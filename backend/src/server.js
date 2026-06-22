import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import { connectDB } from './config/database.js';
import { errorHandler } from './middleware/errorHandler.js';
import rateLimiter from './middleware/rateLimiter.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Rate limiting
app.use('/api/', rateLimiter);

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API Routes (to be implemented)
app.use('/api/auth', require('./routes/authRoutes.js').default);
app.use('/api/users', require('./routes/userRoutes.js').default);
app.use('/api/startups', require('./routes/startupRoutes.js').default);
app.use('/api/business-plans', require('./routes/businessPlanRoutes.js').default);
app.use('/api/market-research', require('./routes/marketResearchRoutes.js').default);
app.use('/api/competitors', require('./routes/competitorRoutes.js').default);
app.use('/api/pitch-decks', require('./routes/pitchDeckRoutes.js').default);
app.use('/api/financial-forecasts', require('./routes/financialForecastRoutes.js').default);
app.use('/api/knowledge-base', require('./routes/knowledgeBaseRoutes.js').default);
app.use('/api/tasks', require('./routes/taskRoutes.js').default);
app.use('/api/team', require('./routes/teamRoutes.js').default);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use(errorHandler);

// Connect to database and start server
const startServer = async () => {
  try {
    await connectDB();
    
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`✅ FounderOS Backend running on port ${PORT}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
