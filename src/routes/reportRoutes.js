import express from 'express';
import Report from '../models/Report.js';

const router = express.Router();

// GET all material reports
router.get('/', async (req, res) => {
  try {
    const reports = await Report.find()
      .sort({ createdAt: -1 })
      .lean();

    res.json(reports);
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({ message: 'Unable to fetch reports.' });
  }
});

// CREATE material title
router.post('/', async (req, res) => {
  try {
    const title = String(req.body.title || '').trim();

    if (!title) {
      return res.status(400).json({
        message: 'Please enter a material title.'
      });
    }

    const existing = await Report.findOne({
      title: { $regex: `^${title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
    });

    if (existing) {
      return res.status(409).json({
        message: 'This material title already exists.'
      });
    }

    const report = await Report.create({ title });

    res.status(201).json(report);
  } catch (error) {
    console.error('Create report error:', error);
    res.status(400).json({
      message: error.message || 'Unable to create material.'
    });
  }
});

// ADD record to a material
router.post('/:id/records', async (req, res) => {
  try {
    const { date, vendor, description, amount } = req.body;
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        message: 'Please enter a valid amount greater than zero.'
      });
    }

    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Material report not found.'
      });
    }

    report.records.push({
      date: date || new Date().toISOString().split('T')[0],
      vendor: String(vendor || '').trim(),
      description: String(description || '').trim(),
      amount: numericAmount
    });

    await report.save();

    res.status(201).json(report);
  } catch (error) {
    console.error('Add report record error:', error);
    res.status(400).json({
      message: error.message || 'Unable to add record.'
    });
  }
});

// DELETE one record
router.delete('/:id/records/:recordId', async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Material report not found.'
      });
    }

    const record = report.records.id(req.params.recordId);

    if (!record) {
      return res.status(404).json({
        message: 'Record not found.'
      });
    }

    record.deleteOne();
    await report.save();

    res.json({
      message: 'Record deleted successfully.',
      report
    });
  } catch (error) {
    console.error('Delete report record error:', error);
    res.status(500).json({
      message: 'Unable to delete record.'
    });
  }
});

// DELETE complete material title and its records
router.delete('/:id', async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Material report not found.'
      });
    }

    res.json({ message: 'Material report deleted successfully.' });
  } catch (error) {
    console.error('Delete material report error:', error);
    res.status(500).json({
      message: 'Unable to delete material report.'
    });
  }
});

export default router;