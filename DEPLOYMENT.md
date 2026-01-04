# Deployment Guide for Rudra Innovation Website

## 🌐 Frontend Deployment (Vercel)

### Prerequisites
- GitHub account
- Vercel account (free tier works)

### Steps

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Next.js
     - Root Directory: `frontend`
     - Build Command: `npm run build`
     - Output Directory: `.next`

3. **Environment Variables**
   Add in Vercel dashboard:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.com
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at `https://your-project.vercel.app`

---

## 🖥️ Backend Deployment (Render)

### Prerequisites
- GitHub account
- Render account (free tier works)
- MongoDB Atlas account

### Steps

1. **Setup MongoDB Atlas**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create free cluster
   - Create database user
   - Whitelist all IPs (0.0.0.0/0) for Render
   - Get connection string

2. **Deploy on Render**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - Name: `rudra-innovation-api`
     - Root Directory: `backend`
     - Build Command: `npm install`
     - Start Command: `npm start`

3. **Environment Variables**
   Add in Render dashboard:
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=<your-mongodb-atlas-connection-string>
   JWT_SECRET=<generate-secure-random-string>
   FRONTEND_URL=https://your-vercel-app.vercel.app
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment
   - Note your backend URL

5. **Update Frontend**
   - Go back to Vercel
   - Update `NEXT_PUBLIC_API_URL` with your Render URL
   - Redeploy

---

## 🐳 Docker Deployment (Alternative)

### Docker Compose

Create `docker-compose.yml` in root:

```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/rudra-innovation
      - JWT_SECRET=your-secret-key
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:5000
    depends_on:
      - backend

volumes:
  mongodb_data:
```

Run:
```bash
docker-compose up -d
```

---

## 🚀 VPS Deployment (DigitalOcean/AWS/etc.)

### Requirements
- Ubuntu 20.04+ server
- Domain name (optional)

### Setup Script

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Install PM2
sudo npm install -g pm2

# Clone repository
git clone <your-repo-url>
cd rudra-innovation-website

# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with production values
nano .env
npm run seed
pm2 start server.js --name rudra-api

# Frontend setup
cd ../frontend
npm install
npm run build
pm2 start npm --name rudra-frontend -- start

# Save PM2 configuration
pm2 save
pm2 startup

# Install Nginx (optional)
sudo apt install -y nginx

# Configure Nginx
sudo nano /etc/nginx/sites-available/rudra-innovation
```

Nginx config:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/rudra-innovation /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🔒 SSL Certificate (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

---

## 📊 Monitoring

### PM2 Monitoring
```bash
pm2 monit
pm2 logs
```

### Health Checks
- Frontend: `https://your-domain.com`
- Backend: `https://your-domain.com/api/health`

---

## 🔄 CI/CD (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## ✅ Post-Deployment Checklist

- [ ] Test all pages loading correctly
- [ ] Verify admin login works
- [ ] Check API endpoints responding
- [ ] Test contact form submission
- [ ] Verify 3D animations working
- [ ] Check mobile responsiveness
- [ ] Test SEO meta tags
- [ ] Monitor performance (Lighthouse score)
- [ ] Setup error tracking (Sentry)
- [ ] Configure backups (MongoDB)
- [ ] Setup domain and SSL
- [ ] Update DNS records

---

## 🆘 Troubleshooting

### Frontend not loading
- Check `NEXT_PUBLIC_API_URL` in environment variables
- Verify build logs in Vercel

### Backend API errors
- Check MongoDB connection string
- Verify JWT_SECRET is set
- Check backend logs

### CORS errors
- Update `FRONTEND_URL` in backend `.env`
- Check CORS configuration in `server.js`

---

**Need Help?** Contact: rudrainnovationventures@gmail.com
