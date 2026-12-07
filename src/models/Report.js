import mongoose from 'mongoose';

const reportRecordSchema = new mongoose.Schema({
  date: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  },
  vendor: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  }
}, { timestamps: true });

const reportSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  records: [reportRecordSchema]
}, { timestamps: true });

export default mongoose.model('Report', reportSchema);