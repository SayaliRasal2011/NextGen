
import express from 'express';
import mongoose from 'mongoose';
import Report from '../models/Report.js';

const router = express.Router();

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const validObjectId = id => mongoose.Types.ObjectId.isValid(id);

const getTotalPaid = records =>
  (Array.isArray(records) ? records : []).reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );

const formatReport = report => {
  const data = report?.toObject ? report.toObject() : report;
  const records = Array.isArray(data.records) ? data.records : [];
  const totalPaid = getTotalPaid(records);
  const totalBudget = Number(data.totalBudget) || 0;

  return {
    ...data,
    records,
    totalBudget,
    totalPaid,
    remainingBudget: totalBudget - totalPaid
  };
};

const validPositiveAmount = value => {
  if (value === '' || value === undefined || value === null) return null;

  const amount = Number(value);

  return Number.isFinite(amount) && amount > 0 ? amount : null;
};

// GET ALL WORK BUDGETS
router.get('/', async (req, res) => {
  try {
    const filter = {};

    if (req.query.projectId) {
      filter.projectId = String(req.query.projectId);
    }

    const reports = await Report.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return res.json(reports.map(formatReport));
  } catch (error) {
    console.error('Get work budgets error:', error);

    return res.status(500).json({
      message: 'Unable to fetch work budgets.',
      error: error.message
    });
  }
});

// CREATE WORK BUDGET
router.post('/', async (req, res) => {
  try {
    const projectId = String(req.body.projectId || '').trim();
    const projectName = String(req.body.projectName || '').trim();
    const title = String(req.body.title || '').trim();
    const totalBudget = validPositiveAmount(req.body.totalBudget);

    if (!projectId || !projectName) {
      return res.status(400).json({
        message: 'Please select a project.'
      });
    }

    if (!title) {
      return res.status(400).json({
        message: 'Please enter the work name.'
      });
    }

    if (totalBudget === null) {
      return res.status(400).json({
        message: 'Please enter a valid budget greater than zero.'
      });
    }

    const duplicate = await Report.findOne({
      projectId,
      title: {
        $regex: `^${escapeRegex(title)}$`,
        $options: 'i'
      }
    });

    if (duplicate) {
      return res.status(409).json({
        message: 'This work item already exists in this project.'
      });
    }

    const report = await Report.create({
      projectId,
      projectName,
      title,
      totalBudget,
      records: []
    });

    return res.status(201).json(formatReport(report));
  } catch (error) {
    console.error('Create work budget error:', error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This work name already exists for this project.'
      });
    }

    return res.status(400).json({
      message: error.message || 'Unable to save work budget.'
    });
  }
});

// UPDATE WORK NAME / BUDGET
router.put('/:id', async (req, res) => {
  try {
    if (!validObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid work item ID.'
      });
    }

    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Work item not found.'
      });
    }

    if (req.body.title !== undefined) {
      const title = String(req.body.title || '').trim();

      if (!title) {
        return res.status(400).json({
          message: 'Please enter the work name.'
        });
      }

      const duplicate = await Report.findOne({
        _id: { $ne: report._id },
        projectId: report.projectId,
        title: {
          $regex: `^${escapeRegex(title)}$`,
          $options: 'i'
        }
      });

      if (duplicate) {
        return res.status(409).json({
          message: 'This work item already exists in this project.'
        });
      }

      report.title = title;
    }

    if (req.body.totalBudget !== undefined) {
      const budget = validPositiveAmount(req.body.totalBudget);

      if (budget === null) {
        return res.status(400).json({
          message: 'Please enter a valid budget greater than zero.'
        });
      }

      // Allow budget to be lower than total payments.
      // Negative balance is allowed.
      report.totalBudget = budget;
    }

    await report.save();

    return res.json(formatReport(report));
  } catch (error) {
    console.error('Update work budget error:', error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This work name already exists in this project.'
      });
    }

    return res.status(400).json({
      message: error.message || 'Unable to update work budget.'
    });
  }
});

// ADD PAYMENT
router.post('/:id/records', async (req, res) => {
  try {
    if (!validObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid work item ID.'
      });
    }

    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Work item not found.'
      });
    }

    const amount = validPositiveAmount(req.body.amount);

    if (amount === null) {
      return res.status(400).json({
        message: 'Please enter a valid payment amount greater than zero.'
      });
    }

    // IMPORTANT:
    // Do not compare payment with remaining budget.
    // Payments above the work budget are allowed.
    report.records.push({
      date: req.body.date || new Date().toISOString().slice(0, 10),
      paidTo: String(req.body.paidTo || '').trim(),
      description: String(req.body.description || '').trim(),
      amount
    });

    await report.save();

    return res.status(201).json(formatReport(report));
  } catch (error) {
    console.error('Add payment error:', error);

    return res.status(400).json({
      message: error.message || 'Unable to save payment.'
    });
  }
});

// EDIT PAYMENT
router.put('/:id/records/:recordId', async (req, res) => {
  try {
    if (
      !validObjectId(req.params.id) ||
      !validObjectId(req.params.recordId)
    ) {
      return res.status(400).json({
        message: 'Invalid work or payment ID.'
      });
    }

    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Work item not found.'
      });
    }

    const record = report.records.id(req.params.recordId);

    if (!record) {
      return res.status(404).json({
        message: 'Payment not found.'
      });
    }

    const amount = req.body.amount !== undefined
      ? validPositiveAmount(req.body.amount)
      : Number(record.amount);

    if (
      amount === null ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return res.status(400).json({
        message: 'Please enter a valid payment amount greater than zero.'
      });
    }

    // Editing a payment also has no remaining-budget restriction.
    if (req.body.date !== undefined) {
      record.date = req.body.date;
    }

    if (req.body.paidTo !== undefined) {
      record.paidTo = String(req.body.paidTo || '').trim();
    }

    if (req.body.description !== undefined) {
      record.description = String(req.body.description || '').trim();
    }

    record.amount = amount;

    await report.save();

    return res.json(formatReport(report));
  } catch (error) {
    console.error('Edit payment error:', error);

    return res.status(400).json({
      message: error.message || 'Unable to update payment.'
    });
  }
});

// DELETE PAYMENT
router.delete('/:id/records/:recordId', async (req, res) => {
  try {
    if (
      !validObjectId(req.params.id) ||
      !validObjectId(req.params.recordId)
    ) {
      return res.status(400).json({
        message: 'Invalid work or payment ID.'
      });
    }

    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Work item not found.'
      });
    }

    const record = report.records.id(req.params.recordId);

    if (!record) {
      return res.status(404).json({
        message: 'Payment not found.'
      });
    }

    record.deleteOne();

    await report.save();

    return res.json({
      message: 'Payment deleted successfully.',
      report: formatReport(report)
    });
  } catch (error) {
    console.error('Delete payment error:', error);

    return res.status(500).json({
      message: error.message || 'Unable to delete payment.'
    });
  }
});

// DELETE WORK ITEM AND PAYMENT HISTORY
router.delete('/:id', async (req, res) => {
  try {
    if (!validObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid work item ID.'
      });
    }

    const report = await Report.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Work item not found.'
      });
    }

    return res.json({
      message: 'Work item and payment history deleted successfully.'
    });
  } catch (error) {
    console.error('Delete work budget error:', error);

    return res.status(500).json({
      message: error.message || 'Unable to delete work item.'
    });
  }
});

export default router;
