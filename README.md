# FounderOS - AI Powered Startup Operating System

FounderOS is a comprehensive SaaS platform that acts as an AI Co-Founder, helping entrepreneurs validate ideas, generate business plans, perform market research, analyze competitors, create investor pitch decks, and manage startup operations from a single platform.

## 🎯 Key Features

- **AI Co-Founder Dashboard**: Personalized startup insights and recommendations
- **Business Plan Generator**: Automated business plan creation with AI
- **Market Research Engine**: Industry trends, SWOT analysis, TAM/SAM/SOM
- **Competitor Intelligence**: Track and analyze competitors
- **Investor Pitch Deck Generator**: Create professional pitch decks (10-15 slides)
- **Financial Forecasting**: Revenue forecasts, cash flow analysis, runway calculator
- **Startup Knowledge Base**: RAG system with LangChain + Pinecone for document intelligence
- **Team Management**: Invite members, assign tasks, kanban board
- **Role-Based Access**: Founder, Team Member, Investor roles

## 📋 Tech Stack

### Frontend
- **React.js** with **Vite**
- **Tailwind CSS** for styling
- **ShadCN UI** component library
- **Redux Toolkit** for state management
- **Recharts** for data visualization

### Backend
- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose**
- **JWT** authentication with refresh tokens
- **OpenAI API** for AI features
- **LangChain** for RAG pipeline
- **Pinecone** for vector storage

### DevOps
- **Docker** containerization
- **Docker Compose** for local development
- **Vercel** for frontend deployment
- **Render/AWS** for backend deployment

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Docker & Docker Compose
- OpenAI API key
- Pinecone API key

### Installation

```bash
# Install all dependencies
npm run install:all

# Set up environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Start development server
npm run dev

# Or start with Docker
docker-compose up -d
```

### Environment Variables

See `backend/.env.example` and `frontend/.env.example` for required configurations.

## 📁 Project Structure

```
FounderOS/
├── frontend/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── store/           # Redux store
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks
│   │   └── utils/           # Utilities
│   └── package.json
├── backend/                   # Express backend
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── services/        # Business logic
│   │   └── config/          # Configuration
│   └── package.json
├── docs/                      # Documentation
├── docker-compose.yml
└── README.md
```

## 🔐 Security Features

- JWT-based authentication with refresh tokens
- Rate limiting on API endpoints
- Helmet.js for HTTP headers protection
- Input validation with Zod
- Secure password hashing (bcrypt)
- CORS configuration
- API protection with middleware

## 📚 API Documentation

API documentation is available at `/api-docs` (Swagger UI) when running the backend in development mode.

## 🐳 Docker Deployment

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

## 📦 Database Schema

- **User**: Authentication and profile management
- **Startup**: Startup information and metadata
- **BusinessPlan**: Generated business plans
- **MarketResearch**: Market research reports
- **Competitor**: Competitor analysis data
- **PitchDeck**: Generated investor pitch decks
- **FinancialForecast**: Financial projections
- **KnowledgeDocument**: Uploaded documents for RAG
- **Task**: Team tasks and assignments
- **Notification**: User notifications

## 🧪 Testing

```bash
# Backend tests
cd backend && npm run test

# Frontend tests
cd frontend && npm run test
```

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel deploy
```

### Backend (Render/AWS)
```bash
cd backend
npm run build
# Follow provider-specific deployment steps
```

## 📞 Support

For issues and questions, please open an issue on GitHub.

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please follow the contribution guidelines.

---

**FounderOS - Building the Future of Startup Operations** 🚀
