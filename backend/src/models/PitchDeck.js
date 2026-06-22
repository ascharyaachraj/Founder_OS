import mongoose from 'mongoose';

const pitchDeckSchema = new mongoose.Schema(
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
    title: {
      type: String,
      required: true,
    },
    slides: [
      {
        slideNumber: Number,
        title: String,
        content: String,
        speakerNotes: String,
        visualElements: [String],
      },
    ],
    slides_structure: {
      coverSlide: String,
      problem: String,
      solution: String,
      marketOpportunity: String,
      product: String,
      businessModel: String,
      traction: String,
      competition: String,
      financials: String,
      team: String,
      fundingAsk: String,
    },
    fundingAsked: {
      amount: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' },
      purpose: String,
    },
    teamInfo: [
      {
        name: String,
        role: String,
        bio: String,
        image: String,
      },
    ],
    pptxUrl: {
      type: String,
      default: null,
    },
    pdfUrl: {
      type: String,
      default: null,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const PitchDeck = mongoose.model('PitchDeck', pitchDeckSchema);

export default PitchDeck;
