import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';

import swaggerSpec from './config/swagger.js';
import { connectDB } from './config/database.js';
import { errorHandler } from './middleware/errorHandler.js';
import rateLimiter from './middleware/rateLimiter.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import startupRoutes from './routes/startupRoutes.js';
import businessPlanRoutes from './routes/businessPlanRoutes.js';
import marketResearchRoutes from './routes/marketResearchRoutes.js';
import competitorRoutes from './routes/competitorRoutes.js';
import pitchDeckRoutes from './routes/pitchDeckRoutes.js';
import financialForecastRoutes from './routes/financialForecastRoutes.js';
import knowledgeBaseRoutes from './routes/knowledgeBaseRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import teamRoutes from './routes/teamRoutes.js';

dotenv.config();

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

app.use('/api', rateLimiter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/startups', startupRoutes);
app.use('/api/business-plans', businessPlanRoutes);
app.use('/api/market-research', marketResearchRoutes);
app.use('/api/competitors', competitorRoutes);
app.use('/api/pitch-decks', pitchDeckRoutes);
app.use('/api/financial-forecasts', financialForecastRoutes);
app.use('/api/knowledge-base', knowledgeBaseRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/team', teamRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`✅ FounderOS Backend running on port ${PORT}`);
      console.log(`📚 API Docs: http://localhost:${PORT}/api-docs`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;