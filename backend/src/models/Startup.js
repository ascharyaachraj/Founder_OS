import mongoose from 'mongoose';

const startupSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    tagline: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    industry: {
      type: String,
      required: true,
    },
    stage: {
      type: String,
      enum: ['idea', 'pre-seed', 'seed', 'series-a', 'series-b', 'growth'],
      default: 'idea',
    },
    targetMarket: {
      type: String,
      default: '',
    },
    problemStatement: {
      type: String,
      default: '',
    },
    solutionStatement: {
      type: String,
      default: '',
    },
    revenueModel: {
      type: String,
      enum: ['b2b', 'b2c', 'b2b2c', 'marketplace', 'saas', 'freemium', 'subscription', 'other'],
      default: 'b2b',
    },
    logo: {
      type: String,
      default: null,
    },
    website: {
      type: String,
      default: null,
    },
    teamSize: {
      type: Number,
      default: 1,
    },
    fundingRaised: {
      type: Number,
      default: 0,
    },
    fundingTarget: {
      type: Number,
      default: 0,
    },
    fundingCurrency: {
      type: String,
      default: 'USD',
    },
    monthlyRecurringRevenue: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['active', 'archived', 'failed'],
      default: 'active',
    },
    members: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        role: String,
        joinedAt: Date,
      },
    ],
    settings: {
      isPublic: { type: Boolean, default: false },
      allowComments: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

const Startup = mongoose.model('Startup', startupSchema);

export default Startup;
