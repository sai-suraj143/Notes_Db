import mongoose, { Schema, models } from 'mongoose';

const noteSchema = new Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true, trim: true },
}, { timestamps: true });

export default models.Note || mongoose.model('Note', noteSchema);
