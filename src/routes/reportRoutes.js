import express from 'express';
import mongoose from 'mongoose';
import Report from '../models/Report.js';

const router = express.Router();

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const formatReport = report => {
  const data = report.toObject ? report.toObject() : report;
  const records = Array.isArray(data.records) ? data.records : [];
  const totalPaid = records.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalBudget = Number(data.totalBudget || 0);

  return {
    ...data,
    records,
    totalPaid,
    remainingBudget: totalBudget - totalPaid
  };
};

const validObjectId = id => mongoose.Types.ObjectId.isValid(id);

// GET /api/reports or /api/reports?projectId=...
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.projectId) filter.projectId = String(req.query.projectId);

    const reports = await Report.find(filter).sort({ createdAt: -1 }).lean();
    res.json(reports.map(formatReport));
  } catch (error) {
    console.error('Get work budgets error:', error);
    res.status(500).json({ message: 'Unable to fetch work budgets.' });
  }
});

// CREATE A WORK BUDGET
router.post('/', async (req, res) => {
  try {
    const projectId = String(req.body.projectId || '').trim();
    const projectName = String(req.body.projectName || '').trim();
    const title = String(req.body.title || '').trim();
    const totalBudget = Number(req.body.totalBudget);

    if (!projectId || !projectName) {
      return res.status(400).json({ message: 'Please select a project.' });
    }
    if (!title) {
      return res.status(400).json({ message: 'Please enter the work name.' });
    }
    if (
      req.body.totalBudget === '' ||
      req.body.totalBudget === undefined ||
      !Number.isFinite(totalBudget) ||
      totalBudget <= 0
    ) {
      return res.status(400).json({ message: 'Please enter a valid budget greater than zero.' });
    }

    const duplicate = await Report.findOne({
      projectId,
      title: { $regex: `^${escapeRegex(title)}$`, $options: 'i' }
    });

    if (duplicate) {
      return res.status(409).json({ message: 'This work item already exists in this project.' });
    }

    const report = await Report.create({
      projectId,
      projectName,
      title,
      totalBudget,
      records: []
    });

    res.status(201).json(formatReport(report));
  } catch (error) {
    console.error('Create work budget error:', error);
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This work name already exists for this project. Check the MongoDB indexes if it happens for another project.' });
    }
    res.status(400).json({ message: error.message || 'Unable to save work budget.' });
  }
});

// UPDATE WORK NAME / BUDGET
router.put('/:id', async (req, res) => {
  try {
    if (!validObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid work item ID.' });
    }

    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Work item not found.' });

    if (req.body.title !== undefined) {
      const title = String(req.body.title || '').trim();
      if (!title) return res.status(400).json({ message: 'Please enter the work name.' });

      const duplicate = await Report.findOne({
        _id: { $ne: report._id },
        projectId: report.projectId,
        title: { $regex: `^${escapeRegex(title)}$`, $options: 'i' }
      });
      if (duplicate) {
        return res.status(409).json({ message: 'This work item already exists in this project.' });
      }
      report.title = title;
    }

    if (req.body.totalBudget !== undefined) {
      const budget = Number(req.body.totalBudget);
      if (
        req.body.totalBudget === '' ||
        !Number.isFinite(budget) ||
        budget <= 0
      ) {
        return res.status(400).json({ message: 'Please enter a valid budget greater than zero.' });
      }

      const alreadyPaid = report.records.reduce((sum, item) => sum + Number(item.amount || 0), 0);
      if (budget < alreadyPaid) {
        return res.status(400).json({
          message: `Budget cannot be less than the amount already paid (${alreadyPaid}).`
        });
      }
      report.totalBudget = budget;
    }

    await report.save();
    res.json(formatReport(report));
  } catch (error) {
    console.error('Update work budget error:', error);
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This work name already exists for this project.' });
    }
    res.status(400).json({ message: error.message || 'Unable to update work budget.' });
  }
});

// ADD PAYMENT
router.post('/:id/records', async (req, res) => {
  try {
    if (!validObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid work item ID.' });
    }

    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Work item not found.' });

    const amount = Number(req.body.amount);
    if (
      req.body.amount === '' ||
      req.body.amount === undefined ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return res.status(400).json({ message: 'Please enter a valid payment amount greater than zero.' });
    }

    const alreadyPaid = report.records.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const remaining = Number(report.totalBudget) - alreadyPaid;
    if (amount > remaining) {
      return res.status(400).json({
        message: `Payment exceeds the remaining budget of ₹${remaining.toLocaleString('en-IN')}.`
      });
    }

    report.records.push({
      date: req.body.date || new Date().toISOString().slice(0, 10),
      paidTo: String(req.body.paidTo || '').trim(),
      description: String(req.body.description || '').trim(),
      amount
    });

    await report.save();
    res.status(201).json(formatReport(report));
  } catch (error) {
    console.error('Add payment error:', error);
    res.status(400).json({ message: error.message || 'Unable to save payment.' });
  }
});

// EDIT PAYMENT
router.put('/:id/records/:recordId', async (req, res) => {
  try {
    if (!validObjectId(req.params.id) || !validObjectId(req.params.recordId)) {
      return res.status(400).json({ message: 'Invalid work or payment ID.' });
    }

    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Work item not found.' });

    const record = report.records.id(req.params.recordId);
    if (!record) return res.status(404).json({ message: 'Payment not found.' });

    const amount = req.body.amount !== undefined ? Number(req.body.amount) : Number(record.amount);
    if (
      req.body.amount === '' ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return res.status(400).json({ message: 'Please enter a valid payment amount.' });
    }

    const paidWithoutThis = report.records.reduce((sum, item) => {
      return item._id.toString() === req.params.recordId
        ? sum
        : sum + Number(item.amount || 0);
    }, 0);

    if (paidWithoutThis + amount > Number(report.totalBudget)) {
      return res.status(400).json({ message: 'Payment exceeds the remaining budget.' });
    }

    if (req.body.date !== undefined) record.date = req.body.date;
    if (req.body.paidTo !== undefined) record.paidTo = String(req.body.paidTo || '').trim();
    if (req.body.description !== undefined) record.description = String(req.body.description || '').trim();
    record.amount = amount;

    await report.save();
    res.json(formatReport(report));
  } catch (error) {
    console.error('Edit payment error:', error);
    res.status(400).json({ message: error.message || 'Unable to update payment.' });
  }
});

// DELETE PAYMENT
router.delete('/:id/records/:recordId', async (req, res) => {
  try {
    if (!validObjectId(req.params.id) || !validObjectId(req.params.recordId)) {
      return res.status(400).json({ message: 'Invalid work or payment ID.' });
    }

    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Work item not found.' });

    const record = report.records.id(req.params.recordId);
    if (!record) return res.status(404).json({ message: 'Payment not found.' });

    record.deleteOne();
    await report.save();

    res.json({
      message: 'Payment deleted successfully.',
      report: formatReport(report)
    });
  } catch (error) {
    console.error('Delete payment error:', error);
    res.status(500).json({ message: 'Unable to delete payment.' });
  }
});

// DELETE WORK ITEM AND ITS PAYMENT HISTORY
router.delete('/:id', async (req, res) => {
  try {
    if (!validObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid work item ID.' });
    }

    const report = await Report.findByIdAndDelete(req.params.id);
    if (!report) return res.status(404).json({ message: 'Work item not found.' });

    res.json({ message: 'Work item and payment history deleted successfully.' });
  } catch (error) {
    console.error('Delete work budget error:', error);
    res.status(500).json({ message: 'Unable to delete work item.' });
  }
});

export default router;
