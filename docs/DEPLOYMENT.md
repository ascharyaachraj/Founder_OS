# FounderOS Deployment Guide

## Prerequisites

- Node.js v18+
- Docker & Docker Compose
- Git
- MongoDB Atlas account (or local MongoDB)
- GitHub account
- Accounts for: OpenAI, Pinecone, Cloudinary

## Local Development Setup

### 1. Clone Repository

```bash
git clone https://github.com/ascharyaachraj/FounderOS.git
cd FounderOS
```

### 2. Environment Configuration

#### Backend Setup
```bash
cd backend
cp .env.example .env
```

Fill in `.env` with:
- MongoDB connection string
- JWT secrets
- OpenAI API key
- Pinecone credentials
- Cloudinary credentials

#### Frontend Setup
```bash
cd ../frontend
cp .env.example .env
```

### 3. Install Dependencies

```bash
npm run install:all
```

### 4. Start Development Server

```bash
npm run dev
```

This starts both backend (http://localhost:5000) and frontend (http://localhost:5173) in parallel.

## Docker Deployment

### Local Docker Setup

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Docker Build

```bash
# Build images
docker build -t founderOS-backend ./backend
docker build -t founderOS-frontend ./frontend

# Push to registry
docker tag founderOS-backend yourusername/founderOS-backend
docker push yourusername/founderOS-backend
```

## Frontend Deployment (Vercel)

### Setup

1. Go to [Vercel.com](https://vercel.com) and sign up/login
2. Click "New Project"
3. Import from GitHub repository
4. Select the `frontend` folder as the root directory

### Environment Variables

Add in Vercel project settings:
```
VITE_API_URL=https://api.founderOS.com/api
```

### Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel deploy --prod
```

## Backend Deployment (Render)

### Setup

1. Go to [Render.com](https://render.com) and sign up/login
2. Click "New +"
3. Select "Web Service"
4. Connect GitHub repository

### Configuration

- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment**: Node

### Environment Variables

Add in Render dashboard:
- All variables from `backend/.env.example`

### Deployment

```bash
# Push to GitHub, Render auto-deploys
git add .
git commit -m "Deploy to production"
git push origin main
```

## Backend Deployment (AWS EC2)

### Setup EC2 Instance

```bash
# 1. Launch Ubuntu 20.04 LTS instance
# 2. SSH into instance
ssh -i your-key.pem ec2-user@your-instance-ip

# 3. Install dependencies
sudo yum update -y
sudo yum install -y nodejs git docker

# 4. Clone repository
git clone https://github.com/ascharyaachraj/FounderOS.git
cd FounderOS/backend

# 5. Install Node dependencies
npm install

# 6. Set environment variables
nano .env
# Add all required variables

# 7. Install PM2 for process management
npm install -g pm2
pm2 start src/server.js --name "FounderOS"
pm2 startup
pm2 save

# 8. Setup Nginx reverse proxy
# Edit /etc/nginx/sites-available/default
# Configure to proxy requests to http://localhost:5000
```

### SSL Certificate (Let's Encrypt)

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d your-domain.com
```

## Database Setup

### MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Add to `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/founderOS
   ```

### Local MongoDB

```bash
# Docker
docker run -d -p 27017:27017 --name founderOS-mongo mongo:7.0

# Or install locally
# https://docs.mongodb.com/manual/installation/
```

## CI/CD Pipeline

### GitHub Actions Setup

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy FounderOS

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run lint
      - run: npm run test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        run: |
          npm install -g vercel
          vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## Monitoring

### Uptime Monitoring
- Use [UptimeRobot](https://uptimerobot.com)
- Configure to monitor `/api/health`

### Error Tracking
- Setup [Sentry](https://sentry.io)
- Get DSN and add to environment variables

### Logging
- Backend logs to console
- Frontend errors to Sentry
- Use CloudWatch for AWS deployments

## Security Checklist

- [ ] Disable MongoDB public access
- [ ] Use strong JWT secrets
- [ ] Enable CORS only for your domains
- [ ] Use HTTPS/SSL certificates
- [ ] Set up rate limiting (done in code)
- [ ] Regular security updates
- [ ] Environment variables in secrets, not in code
- [ ] Enable 2FA for GitHub, hosting providers

## Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000
# Kill process if needed
kill -9 <PID>
```

### MongoDB connection fails
- Check connection string
- Verify whitelist IP on MongoDB Atlas
- Check firewall rules

### Frontend not connecting to backend
- Check VITE_API_URL environment variable
- Verify CORS is enabled on backend
- Check network tab in browser DevTools

## Performance Optimization

### Frontend
- Enable gzip compression
- Minify CSS/JS
- Use image optimization
- Implement code splitting
- Cache static assets

### Backend
- Enable database indexing
- Use caching (Redis)
- Optimize queries
- Implement pagination
- Use CDN for uploads

## Scaling

### Horizontal Scaling
- Use load balancer (AWS ALB, Render)
- Multiple backend instances
- Stateless sessions with Redis

### Vertical Scaling
- Increase server resources
- Upgrade database plan
- Cache more aggressively

---

For production issues, check logs and create GitHub issues.
