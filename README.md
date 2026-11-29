# 🧠 MindSpire — EdTech Learning Platform

A full-stack EdTech platform where instructors can create & sell courses and students can learn, track progress, and pay securely.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (CRA), Tailwind CSS, Redux Toolkit |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Email | Brevo (Transactional Email API) |
| Media | Cloudinary (image/video uploads) |
| Payments | Razorpay |
| Auth | JWT, bcrypt, OTP verification |

---

## ✨ Features

- 🔐 **Authentication** — Signup with OTP email verification, Login, Forgot Password
- 👨‍🎓 **Student** — Browse courses, enroll, track progress, video lectures
- 👨‍🏫 **Instructor** — Create/edit courses, manage sections & subsections, dashboard analytics
- 💳 **Payments** — Razorpay integration for course purchases
- ☁️ **Media Upload** — Cloudinary for profile pictures and course videos
- ⭐ **Reviews** — Rate and review enrolled courses
- 📧 **Email Notifications** — OTP, enrollment confirmation, payment success

---

## 📁 Project Structure

```
Mindspire/
├── Backend/
│   ├── config/          # DB, Cloudinary, Razorpay config
│   ├── controllers/     # Route handlers
│   ├── middlewares/     # Auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── utils/           # mailSender, imageUploader
│   ├── mail/templates/  # Email HTML templates
│   └── index.js         # Server entry point
│
├── Frontend/
│   ├── public/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── pages/       # Route pages
│       ├── slices/      # Redux slices
│       ├── services/    # API calls
│       └── App.js
│
├── start-backend.bat    # Windows: start backend
├── start-frontend.bat   # Windows: start frontend
└── README.md
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free)
- Brevo account (free — for emails)
- Cloudinary account (free — for media)
- Razorpay account (for payments)

---

### 1. Clone the repo

```bash
git clone https://github.com/ajayrajiet/Mindspire.git
cd Mindspire
```

---

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend/`:

```env
PORT=4000
FRONTEND_URL=http://localhost:3000
DATABASE_URL=your_mongodb_atlas_connection_string

JWT_SECRET=your_jwt_secret_key

# Cloudinary
FOLDER_NAME=Mindspire
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret

# Brevo Email API
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=your_verified_sender_email

# Razorpay
RAZORPAY_KEY=your_razorpay_key_id
RAZORPAY_SECRET=your_razorpay_secret
```

Start the backend:
```bash
npm start
```
> Server runs at `http://localhost:4000`

---

### 3. Frontend Setup

```bash
cd Frontend
npm install
```

Create a `.env` file inside `Frontend/`:

```env
REACT_APP_BASE_URL=http://localhost:4000/api/v1
```

Start the frontend:
```bash
npm start
```
> App runs at `http://localhost:3000`

---

## 🔑 Getting API Keys

| Service | Free Tier | Link |
|---------|-----------|------|
| MongoDB Atlas | 512MB free | [cloud.mongodb.com](https://cloud.mongodb.com) |
| Brevo | 300 emails/day | [app.brevo.com](https://app.brevo.com) |
| Cloudinary | 25GB free | [cloudinary.com](https://cloudinary.com) |
| Razorpay | Test mode free | [razorpay.com](https://razorpay.com) |

---

## 📸 Screenshots

> Coming soon...

---

## 🛠️ API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/sendotp` | Send OTP to email |
| POST | `/api/v1/auth/signup` | Register new user |
| POST | `/api/v1/auth/login` | Login |
| POST | `/api/v1/auth/reset-password-token` | Forgot password |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/course/getAllCourses` | Fetch all courses |
| POST | `/api/v1/course/createCourse` | Create course (Instructor) |
| POST | `/api/v1/course/addSection` | Add section |
| POST | `/api/v1/course/addSubSection` | Add subsection/video |

---

## 👨‍💻 Author

**Ajay Rajawase**
- GitHub: [@ajayrajiet](https://github.com/ajayrajiet)

---

## 📄 License

This project is for educational purposes.
