# Development Setup Guide

## Initial Setup

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all project dependencies
npm run install:all
```

### 2. Configure Environment

#### Backend
```bash
cd backend
cp .env.example .env
```

Edit `.env` and add:
- MongoDB connection string
- JWT secret keys
- OpenAI API key
- Pinecone credentials
- Cloudinary details

#### Frontend
```bash
cd ../frontend
cp .env.example .env
```

### 3. Start Development Servers

```bash
# From root directory
npm run dev
```

This will start:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173
- API Docs: http://localhost:5000/api-docs

## Project Structure

### Backend
```
backend/
├── src/
│   ├── models/          # MongoDB schemas
│   ├── controllers/     # Request handlers
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── services/        # Business logic
│   ├── config/          # Configuration
│   └── utils/           # Utility functions
├── .env.example         # Environment template
└── package.json         # Dependencies
```

### Frontend
```
frontend/
├── src/
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── store/           # Redux store
│   ├── services/        # API services
│   ├── hooks/           # Custom hooks
│   ├── utils/           # Utilities
│   └── styles/          # CSS/Tailwind
├── .env.example         # Environment template
└── package.json         # Dependencies
```

## Available Commands

### Root Level
```bash
npm run dev              # Start both dev servers
npm run build            # Build both projects
npm run install:all      # Install all dependencies
npm run docker:up        # Start Docker containers
npm run docker:down      # Stop Docker containers
npm run lint             # Lint all code
```

### Backend
```bash
cd backend
npm run dev              # Start backend dev server
npm run start            # Start production server
npm run build            # Build backend
npm run test             # Run tests
npm run lint             # Lint backend code
```

### Frontend
```bash
cd frontend
npm run dev              # Start frontend dev server
npm run build            # Build for production
npm run preview          # Preview build
npm run lint             # Lint frontend code
npm run format           # Format code with Prettier
```

## Database

### Using Docker
```bash
docker run -d -p 27017:27017 --name founderOS-mongo -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password mongo:7.0
```

### Using MongoDB Atlas
1. Create cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Add to `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/founderOS
   ```

## API Testing

### Using Swagger UI
- Navigate to: http://localhost:5000/api-docs
- Test endpoints directly from browser

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "founder"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## Code Style

### Formatting
```bash
# Frontend
cd frontend
npm run format
```

### Linting
```bash
# Check for issues
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

## Debugging

### Backend
```bash
# Enable debug logs
DEBUG=* npm run dev
```

### Frontend
- Open DevTools (F12)
- Use React DevTools extension
- Redux DevTools for state debugging

## Useful Resources

- [Express.js Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [React Documentation](https://react.dev)
- [Redux Toolkit Guide](https://redux-toolkit.js.org)
- [Tailwind CSS](https://tailwindcss.com)

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
lsof -i :5000
# Kill it
kill -9 <PID>
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Database Connection Error
```bash
# Check connection string in .env
# Verify MongoDB is running
# Check firewall/network access
```

## Next Steps

1. Read the [GitHub Setup Guide](./GITHUB_SETUP.md)
2. Review the [Deployment Guide](./DEPLOYMENT.md)
3. Check the main [README](../README.md)

For questions, check the GitHub issues or create a new one.
