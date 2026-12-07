
import mongoose from 'mongoose';

const paymentReceiptSchema = new mongoose.Schema(
  {
    receiptNumber: {
      type: String,
      unique: true,
      required: true
    },

    receiptDate: {
      type: Date,
      required: true,
      default: Date.now
    },

    receivedFrom: {
      type: String,
      required: true,
      trim: true
    },

    contactNumber: {
      type: String,
      default: ''
    },

    address: {
      type: String,
      default: ''
    },

    amountReceived: {
      type: Number,
      required: true,
      min: 0
    },

    amountInWords: {
      type: String,
      default: ''
    },

    paymentMode: {
      type: String,
      enum: ['Cash', 'UPI', 'Bank Transfer', 'Cheque'],
      required: true
    },

    transactionNumber: {
      type: String,
      default: ''
    },

    paymentDescription: {
      type: String,
      default: ''
    },

    authorizedSignature: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

const PaymentReceipt = mongoose.model(
  'PaymentReceipt',
  paymentReceiptSchema
);

export default PaymentReceipt;
