import mongoose from 'mongoose';

const competitorSchema = new mongoose.Schema(
  {
    startupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Startup',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    website: {
      type: String,
      default: null,
    },
    description: {
      type: String,
      default: '',
    },
    fundingRaised: {
      type: Number,
      default: 0,
    },
    fundingCurrency: {
      type: String,
      default: 'USD',
    },
    employeeCount: {
      type: Number,
      default: 0,
    },
    foundedYear: {
      type: Number,
      default: null,
    },
    pricing: [
      {
        tier: String,
        price: Number,
        features: [String],
      },
    ],
    features: [
      {
        name: String,
        description: String,
        availability: { type: String, enum: ['yes', 'no', 'coming_soon'] },
      },
    ],
    strengths: [String],
    weaknesses: [String],
    marketPosition: {
      type: String,
      default: '',
    },
    competitiveAdvantage: {
      type: String,
      default: '',
    },
    logo: {
      type: String,
      default: null,
    },
    reportGeneratedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Competitor = mongoose.model('Competitor', competitorSchema);

export default Competitor;
