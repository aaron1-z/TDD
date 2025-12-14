import mongoose, { Schema, Document } from 'mongoose';

export interface ISweet extends Document {
  name: string;
  category: string;
  price: number;
  quantity: number;
  created_at: Date;
  updated_at: Date;
}

const SweetSchema = new Schema<ISweet>({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

// Update updated_at before saving
SweetSchema.pre('save', function (next) {
  this.updated_at = new Date();
  next();
});

// Create indexes for search functionality
SweetSchema.index({ name: 1 });
SweetSchema.index({ category: 1 });
SweetSchema.index({ price: 1 });
SweetSchema.index({ name: 'text', category: 'text' }); // Text search index

export const Sweet = mongoose.model<ISweet>('Sweet', SweetSchema);

