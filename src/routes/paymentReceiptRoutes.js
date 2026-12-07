
import express from 'express';
import mongoose from 'mongoose';
import PaymentReceipt from '../models/PaymentReceipt.js';

const router = express.Router();

// GET ALL PAYMENT RECEIPTS
router.get('/', async (req, res) => {
  try {
    const receipts = await PaymentReceipt.find()
      .sort({ createdAt: -1 });

    res.status(200).json(receipts);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch payment receipts',
      error: error.message
    });
  }
});

// GET SINGLE PAYMENT RECEIPT
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid receipt ID'
      });
    }

    const receipt = await PaymentReceipt.findById(req.params.id);

    if (!receipt) {
      return res.status(404).json({
        message: 'Payment receipt not found'
      });
    }

    res.status(200).json(receipt);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch payment receipt',
      error: error.message
    });
  }
});

// CREATE PAYMENT RECEIPT
router.post('/', async (req, res) => {
  try {
    const {
      receiptDate,
      receivedFrom,
      contactNumber,
      address,
      amountReceived,
      amountInWords,
      paymentMode,
      transactionNumber,
      paymentDescription,
      authorizedSignature
    } = req.body;

    if (!receivedFrom || !String(receivedFrom).trim()) {
      return res.status(400).json({
        message: 'Customer name is required'
      });
    }

    if (
      amountReceived === undefined ||
      amountReceived === null ||
      amountReceived === '' ||
      !Number.isFinite(Number(amountReceived)) ||
      Number(amountReceived) <= 0
    ) {
      return res.status(400).json({
        message: 'Enter a valid amount received'
      });
    }

    const validModes = [
      'Cash',
      'UPI',
      'Bank Transfer',
      'Cheque'
    ];

    if (!validModes.includes(paymentMode)) {
      return res.status(400).json({
        message: 'Invalid payment mode'
      });
    }

    // Generate a unique receipt number
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');

    let receiptNumber;
    let exists = true;

    while (exists) {
      receiptNumber = `PR-${datePart}-${Math.floor(100000 + Math.random() * 900000)}`;
      exists = await PaymentReceipt.exists({ receiptNumber });
    }

    const receipt = await PaymentReceipt.create({
      receiptNumber,
      receiptDate: receiptDate || new Date(),
      receivedFrom: String(receivedFrom).trim(),
      contactNumber,
      address,
      amountReceived: Number(amountReceived),
      amountInWords,
      paymentMode,
      transactionNumber,
      paymentDescription,
      authorizedSignature
    });

    res.status(201).json({
      message: 'Payment receipt created successfully',
      receipt
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create payment receipt',
      error: error.message
    });
  }
});

// UPDATE PAYMENT RECEIPT
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid receipt ID'
      });
    }

    const allowedFields = [
      'receiptDate',
      'receivedFrom',
      'contactNumber',
      'address',
      'amountReceived',
      'amountInWords',
      'paymentMode',
      'transactionNumber',
      'paymentDescription',
      'authorizedSignature'
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (updateData.amountReceived !== undefined) {
      updateData.amountReceived = Number(updateData.amountReceived);

      if (
        !Number.isFinite(updateData.amountReceived) ||
        updateData.amountReceived <= 0
      ) {
        return res.status(400).json({
          message: 'Enter a valid amount received'
        });
      }
    }

    if (
      updateData.paymentMode !== undefined &&
      !['Cash', 'UPI', 'Bank Transfer', 'Cheque'].includes(updateData.paymentMode)
    ) {
      return res.status(400).json({
        message: 'Invalid payment mode'
      });
    }

    const receipt = await PaymentReceipt.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      {
        new: true,
        runValidators: true
      }
    );

    if (!receipt) {
      return res.status(404).json({
        message: 'Payment receipt not found'
      });
    }

    res.status(200).json({
      message: 'Payment receipt updated successfully',
      receipt
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update payment receipt',
      error: error.message
    });
  }
});

// DELETE PAYMENT RECEIPT
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid receipt ID'
      });
    }

    const receipt = await PaymentReceipt.findByIdAndDelete(
      req.params.id
    );

    if (!receipt) {
      return res.status(404).json({
        message: 'Payment receipt not found'
      });
    }

    res.status(200).json({
      message: 'Payment receipt deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete payment receipt',
      error: error.message
    });
  }
});

export default router;
