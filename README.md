# LinkedIn Clone - Professional Social Media Platform

A full-stack social media web application inspired by LinkedIn, built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Users can create accounts, share posts, like and comment on posts, and manage their profiles.

## 🚀 Live Demo

- **Frontend:** https://linkedin-clone-frontend-kappa.vercel.app
- **Backend API:** https://linkedin-clone-backend-mrym.onrender.com
- **GitHub Repository:** https://github.com/ArshiaMehtaab19/linkedin-clone

## ✨ Features

### Core Features (Required)
- ✅ **User Authentication**: Secure signup and login with JWT tokens
- ✅ **Create Posts**: Share text-based posts (up to 500 characters)
- ✅ **View Feed**: Browse all posts from users in chronological order (latest first)
- ✅ **User Information**: Display user's name and timestamp on posts
- ✅ **Session Management**: Persistent login sessions with logout functionality

### Bonus Features (Implemented)
- ✅ **Like System**: Like and unlike posts with visual feedback
- ✅ **Comment System**: Add comments to posts with real-time updates
- ✅ **Edit Posts**: Edit your own posts after publishing
- ✅ **Delete Posts**: Remove your own posts
- ✅ **User Profile**: Dedicated profile page showing user stats and posts
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices
- ✅ **Modern UI**: Beautiful gradient design with smooth animations

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library for building interactive interfaces
- **React Router DOM** - Client-side routing and navigation
- **Axios** - HTTP client for API requests
- **Context API** - Global state management for authentication
- **CSS3** - Modern styling with gradients, animations, and responsive design

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for data storage
- **Mongoose** - MongoDB object modeling and schema validation
- **JWT (jsonwebtoken)** - Secure token-based authentication
- **bcryptjs** - Password hashing for security
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📋 Prerequisites

Before running this project, make sure you have:
- Node.js (v14 or higher)
- npm (Node Package Manager)
- MongoDB Atlas account (free tier)
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/linkedin-clone.git
cd linkedin-clone
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file with the following variables:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# NODE_ENV=development

# Start the backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create .env file with:
# REACT_APP_API_URL=http://localhost:5000/api

# Start the frontend
npm start
```

Frontend will run on `http://localhost:3000`

## 🌐 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/linkedin-clone
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📡 API Endpoints

### Authentication Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/signup` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |

### Post Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/posts` | Get all posts | Public |
| GET | `/api/posts/:id` | Get single post | Public |
| POST | `/api/posts` | Create new post | Private |
| PUT | `/api/posts/:id` | Update post | Private |
| DELETE | `/api/posts/:id` | Delete post | Private |
| PUT | `/api/posts/:id/like` | Like/Unlike post | Private |
| POST | `/api/posts/:id/comment` | Add comment | Private |

## 🎯 Usage

1. **Sign Up**: Create a new account with your name, email, and password
2. **Login**: Access your account using your credentials
3. **Create Posts**: Share your thoughts in the feed (max 500 characters)
4. **Interact**: Like posts, add comments, and engage with the community
5. **Edit/Delete**: Manage your own posts (edit or delete)
6. **Profile**: View your profile with all your posts and statistics
7. **Logout**: Safely end your session

## 📁 Project Structure
```
linkedin-clone/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   └── postController.js     # Post CRUD operations
│   ├── middleware/
│   │   └── auth.js               # JWT verification middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Post.js               # Post schema
│   ├── routes/
│   │   ├── auth.js               # Auth routes
│   │   └── posts.js              # Post routes
│   ├── .env                      # Environment variables
│   ├── server.js                 # Entry point
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── PostCard.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Feed.jsx
│   │   │   └── Profile.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env
│   └── package.json
└── README.md
```

## 🚀 Deployment

### Backend (Render)
1. Push code to GitHub
2. Create account on [Render.com](https://render.com)
3. Create new Web Service
4. Connect GitHub repository
5. Set build command: `cd backend && npm install`
6. Set start command: `cd backend && npm start`
7. Add environment variables from backend `.env`
8. Deploy

### Frontend (Vercel)
1. Create account on [Vercel.com](https://vercel.com)
2. Import GitHub repository
3. Set root directory to `frontend`
4. Add environment variable: `REACT_APP_API_URL=your_render_backend_url/api`
5. Deploy

## 🎨 Features Showcase

- **Modern UI Design**: Beautiful gradient backgrounds and smooth animations
- **Responsive Layout**: Works perfectly on mobile, tablet, and desktop
- **Real-time Updates**: Instant feedback on likes, comments, and posts
- **Secure Authentication**: JWT-based auth with password hashing
- **Data Validation**: Input validation on both frontend and backend
- **Error Handling**: Comprehensive error messages for better UX

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes and API endpoints
- Input validation and sanitization
- MongoDB injection prevention
- CORS configuration


## 👨‍💻 Author

**[Arshia Mehtaab]**
- GitHub: [@ArshiaMehtaab19](https://github.com/ArshiaMehtaab19)
- Email: arshiamehtaab@gmail.com

## 🙏 Acknowledgments

- Assignment provided by **AppDost** for Full Stack Developer Internship
- Built as part of the technical evaluation process
- Deadline: 3 days from assignment receipt

## 📄 License

This project is created for educational purposes as part of an internship assignment.

## 📧 Contact

For any queries regarding this project, please contact:
- **Email**: arshiamehtaab@gmail.com
- **Assignment Submission**: hr@appdost.in

---

**Built with ❤️ using MERN Stack**
```

---

## 📂 **2. GitHub Upload Issue - "Yowza, there's a lot of files"**

This happens because you're trying to upload **node_modules** folders (which have thousands of files)!

### **Solution: Create .gitignore File**

Before uploading to GitHub, create a `.gitignore` file:

**Create `E:\linkedin-clone\.gitignore`:**
```
# Dependencies
node_modules/
*/node_modules/

# Environment variables
.env
*/.env
backend/.env
frontend/.env

# Build files
frontend/build/
frontend/.env.local
frontend/.env.production.local
frontend/.env.development.local
frontend/.env.test.local

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# OS files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Testing
coverage/

# Misc
.cache/
