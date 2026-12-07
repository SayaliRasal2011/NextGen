import mongoose from 'mongoose';

const invoiceItemSchema = new mongoose.Schema({
  sn: Number,
  description: { type: String, required: true },
  unit: { type: String, default: 'sqft' },
  qty: { type: Number, required: true, default: 1 },
  discount: { type: Number, default: 0 },
  rate: { type: Number, required: true, default: 0 }
});

const invoiceSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  date: { type: String, required: true },
  isGst: { type: Boolean, default: true },
  gstRate: { type: Number, default: 18 },
  company: {
    name: { type: String, default: 'SHREYA CONSTRUCTION' },
    address: { type: String, default: 'Patas Road, Baramati, 413102' },
    gstin: { type: String, default: '' },
    bankName: { type: String, default: '' },
    accountNo: { type: String, default: '' },
    ifsc: { type: String, default: '' }
  },
  billFrom: {
    name: { type: String, required: true },
    gstin: { type: String, default: '' }
  },
  siteLocation: { type: String, default: '' },
  items: [invoiceItemSchema]
}, { timestamps: true });

export default mongoose.model('Invoice', invoiceSchema);