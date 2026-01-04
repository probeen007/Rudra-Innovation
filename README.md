# Rudra Innovation & Media Tech Ventures Pvt. Ltd.
## Full-Stack MERN Website

A premium, futuristic single-page website built with the MERN stack featuring 3D animations, dynamic content management, and enterprise-ready architecture.

---

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **3D Graphics**: Three.js, React Three Fiber
- **State Management**: React Hooks
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

---

## 📁 Project Structure

```
rudra-innovation-website/
├── frontend/
│   ├── components/
│   │   ├── sections/       # Page sections
│   │   ├── layout/         # Layout components
│   │   └── admin/          # Admin components
│   ├── pages/
│   │   ├── index.tsx       # Main landing page
│   │   └── admin/          # Admin routes
│   ├── styles/
│   └── public/
│
└── backend/
    ├── models/             # MongoDB schemas
    ├── routes/             # API routes
    ├── middleware/         # Auth & validation
    └── server.js           # Entry point
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rudra-innovation
JWT_SECRET=your-super-secret-jwt-key-change-this
FRONTEND_URL=http://localhost:3000
```

5. Seed the database (creates admin user):
```bash
npm run seed
```

6. Start the server:
```bash
npm run dev
```

**Default Admin Credentials:**
- Email: `admin@rudrainnovation.com`
- Password: `admin123`
- ⚠️ **Change password after first login!**

---

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. Start development server:
```bash
npm run dev
```

5. Open browser: `http://localhost:3000`

---

## 🎨 Design System

### Color Palette
```css
Primary:   #86e751
Secondary: #1d5745
Accent:    #7bc644
Dark BG:   #0f1f1a
Light BG:  #f8fff4
```

### Typography
- **Headings**: Poppins (600-700)
- **Body**: Inter (400-500)
- **Letter Spacing**: 0.3px

### UI Features
- Glassmorphism cards
- Gradient borders
- Smooth hover animations
- 3D parallax effects

---

## 📄 Pages & Routes

### Public Routes
- `/` - Main landing page (single-page website)

### Admin Routes (Hidden)
- `/admin` - Admin login
- `/admin/dashboard` - CMS dashboard

### Admin Features
- ✅ Manage Services
- ✅ Manage Projects
- ✅ Manage Clients
- ✅ Manage Testimonials
- ✅ View Contact Messages

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/login          - Admin login
```

### Services
```
GET    /api/services            - Get all services
POST   /api/services            - Create service (Admin)
PUT    /api/services/:id        - Update service (Admin)
DELETE /api/services/:id        - Delete service (Admin)
```

### Projects
```
GET    /api/projects            - Get all projects
POST   /api/projects            - Create project (Admin)
PUT    /api/projects/:id        - Update project (Admin)
DELETE /api/projects/:id        - Delete project (Admin)
```

### Clients
```
GET    /api/clients             - Get all clients
POST   /api/clients             - Create client (Admin)
PUT    /api/clients/:id         - Update client (Admin)
DELETE /api/clients/:id         - Delete client (Admin)
```

### Testimonials
```
GET    /api/testimonials        - Get all testimonials
POST   /api/testimonials        - Create testimonial (Admin)
PUT    /api/testimonials/:id    - Update testimonial (Admin)
DELETE /api/testimonials/:id    - Delete testimonial (Admin)
```

### Contact
```
POST   /api/contact             - Submit contact form
GET    /api/contact             - Get all messages (Admin)
DELETE /api/contact/:id         - Delete message (Admin)
```

---

## 🚀 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL=https://your-backend-url.com`
4. Deploy

### Backend (Render/VPS)

1. Push code to GitHub
2. Create new Web Service on Render
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)

1. Create cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_URI` in backend `.env`

---

## 🔒 Security Features

- ✅ JWT Authentication
- ✅ Password Hashing (bcrypt)
- ✅ HTTPS enforcement
- ✅ CORS protection
- ✅ Rate limiting
- ✅ Input sanitization
- ✅ Helmet security headers

---

## ⚡ Performance Optimizations

- ✅ Lazy loading images
- ✅ WebP format support
- ✅ Code splitting
- ✅ Minified assets
- ✅ SSR with Next.js
- ✅ MongoDB indexing

---

## 📱 Sections Overview

1. **Hero Section** - 3D animated background with CTA
2. **About Section** - Company overview with stats
3. **Vision & Mission** - Core values and goals
4. **Services** - Dynamic service cards
5. **Portfolio** - Filterable project showcase
6. **Clients** - Auto-scroll partner logos
7. **Testimonials** - Client reviews carousel
8. **Contact** - Contact form with company info
9. **Footer** - Copyright and social links

---

## 🧪 Testing

Run backend tests:
```bash
cd backend
npm test
```

Run frontend tests:
```bash
cd frontend
npm test
```

---

## 📞 Company Information

**Rudra Innovation & Media Tech Ventures Pvt. Ltd.**
- **Reg No**: 322454/080/081
- **Address**: Maitidevi, Kathmandu Metropolitan City-29, Nepal
- **Email**: rudrainnovationventures@gmail.com
- **Website**: rudrainnovation.com.np

---

## 📝 License

© 2026 Rudra Innovation & Media Tech Ventures Pvt. Ltd. All Rights Reserved.

---

## 👨‍💻 Support

For technical support or queries, contact the development team.

---

## 🎯 Future Enhancements

- [ ] Blog section
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Live chat support
