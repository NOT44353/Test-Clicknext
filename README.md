# Point System

ระบบ Point สำหรับการแลกรับสิทธิพิเศษ พัฒนาด้วย Vue.js และ Node.js

## Features

### Frontend (Vue.js)
- 🔐 ระบบ Authentication ด้วย JWT
- 📱 Responsive Design สำหรับ Mobile
- 🏠 หน้าหลักแสดงคะแนนและสิทธิพิเศษ
- 🎁 หน้ารายการสิทธิพิเศษพร้อมการกรอง
- 📋 หน้ารายละเอียดสิทธิพิเศษพร้อมระบบแลก
- 👤 หน้า Profile พร้อมสถิติ
- 🎨 UI/UX ที่สวยงามด้วย SCSS

### Backend (Node.js/Express)
- 🔒 JWT Authentication
- 🛡️ Security Middleware (Helmet, CORS, Rate Limiting)
- 🎁 API สำหรับจัดการสิทธิพิเศษ
- 💰 ระบบจัดการคะแนน
- 📊 API สำหรับแลกรับสิทธิ์

## Technology Stack

### Frontend
- Vue.js 3
- Vue Router
- Pinia (State Management)
- SCSS
- Axios
- Vue Toastification

### Backend
- Node.js
- Express.js
- JWT (JSON Web Token)
- bcryptjs
- CORS
- Helmet
- Express Rate Limit

## Installation & Setup

### Prerequisites
- Node.js 18+
- Docker & Docker Compose (optional)

### Development Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd point-system
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../backend
npm install
```

4. **Start Backend Server**
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:5000

5. **Start Frontend Development Server**
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:3000

### Production Setup with Docker

1. **Build and Start with Docker Compose**
```bash
docker-compose up --build
```

2. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/logout` - Logout

### Rewards
- `GET /api/rewards` - Get all rewards
- `GET /api/rewards/:id` - Get single reward
- `POST /api/rewards/:id/redeem` - Redeem reward
- `GET /api/rewards/user/redeemed` - Get user's redeemed rewards
- `GET /api/rewards/user/points` - Get user's points

## Demo Credentials

### Test User
- **Username:** admin
- **Password:** password
- **Initial Points:** 1000

## Project Structure

```
point-system/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   └── styles/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── router/
│   │   ├── stores/
│   │   ├── views/
│   │   ├── App.vue
│   │   └── main.js
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Features Detail

### Authentication System
- JWT-based authentication
- Token stored in localStorage
- Automatic token refresh
- Protected routes

### Point System
- Initial points: 1000
- Point deduction on redemption
- Real-time point updates
- Point history tracking

### Reward System
- Multiple reward categories
- Expiry date management
- Terms and conditions
- One-time redemption per reward
- Insufficient points validation

### UI/UX Features
- Mobile-first responsive design
- Smooth animations and transitions
- Loading states
- Error handling
- Toast notifications
- Carousel for rewards display

## Development

### Frontend Development
```bash
cd frontend
npm run dev
```

### Backend Development
```bash
cd backend
npm run dev
```

### Code Structure
- **Components:** Reusable UI components
- **Views:** Page components
- **Stores:** State management with Pinia
- **Router:** Navigation configuration
- **Styles:** SCSS with variables and mixins

## Deployment

### Docker Deployment
```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# Stop services
docker-compose down
```

### Manual Deployment
1. Build frontend: `npm run build`
2. Start backend: `npm start`
3. Serve frontend build files

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- CORS configuration
- Rate limiting
- Security headers with Helmet
- Input validation

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT License
