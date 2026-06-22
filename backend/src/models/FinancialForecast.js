import mongoose from 'mongoose';

const financialForecastSchema = new mongoose.Schema(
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
    forecastPeriod: {
      months: { type: Number, default: 36 },
    },
    monthlyProjections: [
      {
        month: Number,
        revenue: Number,
        costs: Number,
        profitLoss: Number,
        cumulativeCashFlow: Number,
        runway: Number,
      },
    ],
    assumptions: {
      monthlyGrowthRate: { type: Number, default: 0 },
      averageCustomerValue: { type: Number, default: 0 },
      churnRate: { type: Number, default: 0 },
      operationalCost: { type: Number, default: 0 },
    },
    breakEvenAnalysis: {
      breakEvenMonth: { type: Number, default: null },
      breakEvenValue: { type: Number, default: 0 },
    },
    runway: {
      currentCash: { type: Number, default: 0 },
      monthlyBurn: { type: Number, default: 0 },
      runwayMonths: { type: Number, default: 0 },
    },
    capitalRequirements: {
      seed: { type: Number, default: 0 },
      seriesA: { type: Number, default: 0 },
      seriesB: { type: Number, default: 0 },
    },
    chartData: mongoose.Schema.Types.Mixed,
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const FinancialForecast = mongoose.model('FinancialForecast', financialForecastSchema);

export default FinancialForecast;
