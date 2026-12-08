import mongoose from 'mongoose';

const paymentRecordSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
      default: () => new Date().toISOString().slice(0, 10)
    },
    paidTo: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    amount: { type: Number, required: true, min: 0.01 }
  },
  { timestamps: true }
);

const reportSchema = new mongoose.Schema(
  {
    projectId: { type: String, required: true, trim: true, index: true },
    projectName: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    totalBudget: { type: Number, required: true, min: 0.01 },
    records: { type: [paymentRecordSchema], default: [] }
  },
  { timestamps: true }
);

// A work name only needs to be unique inside its own project.
reportSchema.index({ projectId: 1, title: 1 }, { unique: true });

export default mongoose.model('Report', reportSchema);
