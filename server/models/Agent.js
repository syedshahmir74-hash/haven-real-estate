import mongoose from 'mongoose';

const agentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, default: 'Senior Property Consultant' },
  bio: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  office: { type: String, required: true },
  image: { type: String, required: true },
  socials: {
    instagram: { type: String, default: '#' },
    linkedin: { type: String, default: '#' },
    whatsapp: { type: String, default: '#' }
  }
}, { timestamps: true });

export default mongoose.model('Agent', agentSchema);