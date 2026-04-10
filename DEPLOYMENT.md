# RescueBite Backend Deployment Guide

## Quick Deployment Options

### 1. Render (Recommended - Free)
```bash
# 1. Push to GitHub
git init
git add .
git commit -m "RescueBite backend ready"
git remote add origin <your-repo-url>
git push -u origin main

# 2. Deploy on Render
# - Go to render.com
# - Connect GitHub repository
# - Use render.yaml configuration
# - Set environment variables:
#   * NODE_ENV=production
#   * MONGODB_URI=your_mongodb_connection_string
#   * PORT=5000
```

### 2. Docker Deployment
```bash
# Build Docker image
docker build -t rescuebite-backend .

# Run container
docker run -p 5000:5000 --env-file .env rescuebite-backend

# Or with docker-compose
docker-compose up -d
```

### 3. Vercel (Serverless)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Set environment variables in Vercel dashboard
```

### 4. Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

## Environment Variables Required

Create `.env` file:
```bash
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/rescuebite
FRONTEND_URL=https://yourdomain.com
```

## Production Server Features

- **Health Check**: `/health` endpoint
- **CORS**: Configured for production domain
- **MongoDB**: Production-ready connection
- **Error Handling**: Proper error responses
- **Security**: Environment-based configuration

## Testing Production

```bash
# Test locally in production mode
npm run prod

# Test endpoints
curl http://localhost:5000/health
curl http://localhost:5000/api/food
```

## API Endpoints

- `GET /` - API status
- `GET /health` - Health check
- `GET /api/food` - Get all food items
- `POST /api/food` - Add new food item

## Post-Deployment Checklist

- [ ] MongoDB database connected
- [ ] Environment variables set
- [ ] CORS configured for frontend domain
- [ ] Health check passing
- [ ] API endpoints responding
- [ ] SSL certificate active (HTTPS)

## Scaling Considerations

- Add Redis for caching
- Implement rate limiting
- Add monitoring/logging
- Use MongoDB Atlas for managed database
- Set up CDN for static assets
