# Rudra Innovation Website - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Configure Environment

**Backend** - Create `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/rudra-innovation
JWT_SECRET=your-secret-key-here
FRONTEND_URL=http://localhost:3000
```

**Frontend** - Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Step 3: Setup Database

Make sure MongoDB is running, then:
```bash
cd backend
npm run seed
```

This creates an admin user:
- Email: `admin@rudrainnovation.com`
- Password: `admin123`

### Step 4: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 5: Access the Website

- **Main Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **API**: http://localhost:5000/api

---

## 🎨 Adding Content

1. Login to admin panel: http://localhost:3000/admin
2. Use credentials from Step 3
3. Navigate through tabs to manage:
   - Services
   - Projects
   - Clients
   - Testimonials
   - Contact Messages

---

## 📦 Production Build

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

**Backend:**
```bash
cd backend
NODE_ENV=production npm start
```

---

## 🔧 Common Issues

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod`
- Check MONGODB_URI in `.env`

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: Use different port: `npm run dev -- -p 3001`

### Missing Dependencies
```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

---

## 📚 Learn More

- Full documentation: See `README.md`
- API endpoints: See `README.md` → API Endpoints section
- Deployment: See `README.md` → Deployment section

---

**Need Help?** Contact: rudrainnovationventures@gmail.com
