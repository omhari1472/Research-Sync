# Research Sync

![Research Sync](client/public/favicon.png)

## 🎯 Project Overview

**Research Sync** is a comprehensive collaborative research platform designed to streamline the research process by enabling real-time collaboration, document management, version control, and bibliographic search capabilities. The platform serves as a centralized hub where researchers can collaborate, share ideas, and collectively advance knowledge in a seamless, user-friendly environment.

## 🚀 Key Features

### 1. **Real-Time Collaborative Text Editor**
- **Multi-user editing** powered by Socket.IO and Quill.js
- **Live synchronization** of document changes across all connected users
- **Document segmentation** - split documents into 4 manageable segments
- **Auto-save functionality** every 2 seconds
- **Custom toolbar** with rich text formatting options

### 2. **Version Control System (Logbook)**
- **Git-like commit system** for research documents
- **Timestamp tracking** for all document versions
- **Commit messages** to describe changes
- **Version history** accessible through a dedicated logbook interface
- **Document recovery** capabilities

### 3. **Bibliographic Search Integration**
- **Google Scholar integration** via SerpAPI
- **Academic paper search** functionality
- **Search results with snippets and direct links**
- **Dedicated search interface** for finding relevant research

### 4. **Project Management**
- **Create and manage** multiple research projects
- **Room-based collaboration** with unique project IDs
- **Project listing** showing all user projects
- **Join existing projects** via room IDs
- **Project persistence** linked to user accounts

### 5. **User Authentication & Profiles**
- **Secure user registration** and login with bcrypt encryption
- **JWT-based authentication** with HTTP-only cookies
- **Comprehensive user profiles** including:
  - Biography and professional details
  - Age, location, and occupation
  - Papers published count
  - Areas of expertise
  - Profile picture upload via Cloudinary
  - LinkedIn and email contact information

### 6. **Document Export & Merging**
- **PDF generation** from document segments
- **Merge multiple segments** into a single document
- **Custom PDF styling** and formatting
- **Preview before download**

## 🏗️ Technical Architecture

### Frontend Stack
- **React 18.2.0** - Modern UI framework
- **React Router DOM 6.21.1** - Client-side routing
- **Quill 1.3.7** - Rich text editor
- **Socket.IO Client 4.7.3** - Real-time communication
- **Axios 1.6.5** - HTTP client
- **PDF-lib 1.17.1** - PDF generation
- **Tailwind CSS 3.4.1** - Utility-first styling
- **React Toastify 9.1.3** - Notifications

### Backend Stack
- **Node.js & Express 4.18.2** - Server framework
- **Socket.IO 4.7.3** - Real-time WebSocket communication
- **MongoDB & Mongoose 8.0.4** - Database and ODM
- **JWT** - Token-based authentication
- **Bcrypt 5.1.1** - Password hashing
- **Cloudinary 1.41.2** - Image storage and management
- **SerpAPI 2.0.0** - Google Scholar search integration
- **Multer 1.4.5** - File upload handling
- **CORS & Cookie-Parser** - Security and cookie management

## 📊 Database Models

### 1. **User Model**
```javascript
{
  name: String,
  email: String (unique, validated),
  password: String (hashed),
  createdAt: Date
}
```

### 2. **Document Model**
```javascript
{
  _id: String (custom UUID),
  data: Object (Quill Delta format),
  userId: String
}
```

### 3. **Logbook Model**
```javascript
{
  data: Object (document snapshot),
  document_id: String,
  commitMessage: String,
  timestamp: Date
}
```

### 4. **Profile Model**
```javascript
{
  image: { public_id, url },
  bio: String,
  age: Number,
  occupation: String,
  paperPublished: Number,
  location: String,
  expertise: String,
  about: String,
  project: String,
  gmail: String,
  linkedin: String,
  user: ObjectId (ref: User)
}
```

### 5. **Project Model**
```javascript
{
  email: String,
  projectName: String,
  projectId: String
}
```

## 🎯 Challenges Solved

### 1. **Real-Time Collaboration**
**Challenge:** Enabling multiple users to edit documents simultaneously without conflicts.

**Solution:**
- Implemented **Socket.IO** for bidirectional real-time communication
- Used **Quill's Delta format** for operational transformation
- Created **room-based architecture** where users join specific document rooms
- Implemented **change broadcasting** to all connected clients in a room
- Added **auto-save mechanism** to persist changes every 2 seconds

### 2. **Version Control for Research Documents**
**Challenge:** Researchers need to track changes, revert to previous versions, and understand document evolution.

**Solution:**
- Built a **custom version control system** similar to Git
- Implemented **commit functionality** with custom messages
- Created **logbook interface** to view version history
- Stored **complete document snapshots** with timestamps
- Enabled **document recovery** from any previous version

### 3. **Document Segmentation & Management**
**Challenge:** Large research documents can be overwhelming and difficult to collaborate on.

**Solution:**
- Divided documents into **4 manageable segments**
- Each segment has a **unique identifier** (e.g., `documentId:1`, `documentId:2`)
- Implemented **independent editing** per segment
- Created **merge functionality** to combine all segments
- Added **PDF export** for final document compilation

### 4. **Academic Research Integration**
**Challenge:** Researchers need easy access to relevant academic papers and citations.

**Solution:**
- Integrated **SerpAPI for Google Scholar** searches
- Built **dedicated search interface** with result snippets
- Provided **direct links** to academic papers
- Implemented **efficient search result display** with truncation
- Added **loading states** for better UX

### 5. **Multi-User Authentication & Authorization**
**Challenge:** Secure user management with protected routes and data isolation.

**Solution:**
- Implemented **JWT-based authentication** with HTTP-only cookies
- Used **bcrypt** for password hashing and security
- Created **authentication middleware** to protect routes
- Implemented **user-specific data isolation** in database queries
- Added **cookie-based session management**

### 6. **File Upload & Cloud Storage**
**Challenge:** Managing user profile pictures and ensuring scalability.

**Solution:**
- Integrated **Cloudinary** for cloud-based image storage
- Used **Multer** for file upload handling
- Implemented **DataURI conversion** for image processing
- Added **automatic image optimization** (150px width, cropping)
- Organized uploads in **folders for better management**

### 7. **Project Organization & Discovery**
**Challenge:** Users need to manage multiple research projects and collaborate with specific teams.

**Solution:**
- Created **room-based project system** with unique IDs
- Implemented **project creation and listing** functionality
- Enabled **project persistence** across sessions
- Built **"My Projects" dashboard** to view all user projects
- Added **room joining capability** for collaboration

### 8. **PDF Generation from Rich Text**
**Challenge:** Converting formatted documents with multiple segments into professional PDFs.

**Solution:**
- Used **PDF-lib** for client-side PDF generation
- Implemented **document merging** to combine all segments
- Created **preview interface** before PDF download
- Added **proper text wrapping and formatting**
- Implemented **jsPDF integration** for advanced PDF features

### 9. **Cross-Origin Resource Sharing (CORS)**
**Challenge:** Frontend and backend running on different ports need secure communication.

**Solution:**
- Configured **CORS middleware** with specific origin allowlist
- Enabled **credentials: true** for cookie transmission
- Implemented **Socket.IO CORS configuration**
- Added **proper HTTP methods** allowlist (GET, POST, PUT, DELETE)

### 10. **State Management Across Routes**
**Challenge:** Maintaining user state and project data across different pages.

**Solution:**
- Used **sessionStorage** for temporary project data
- Implemented **React Context** (via cookies) for user authentication
- Created **efficient data fetching** on component mount
- Added **loading states** for async operations

## 📁 Project Structure

```
Research-Sync/
├── client/                      # React frontend
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── authentication/  # Login & Signup
│   │   │   ├── dashboard/       # Main dashboard
│   │   │   ├── createProject/   # Project management
│   │   │   ├── logbook/         # Version control UI
│   │   │   ├── searchquery/     # Bibliographic search
│   │   │   ├── UserProfile/     # User profile management
│   │   │   ├── segmentation/    # Document segmentation
│   │   │   ├── landing/         # Landing page
│   │   │   ├── pricing/         # Pricing page
│   │   │   └── utils/           # Utility components
│   │   ├── App.jsx              # Main routing
│   │   └── index.js             # Entry point
│   └── package.json
├── server/                      # Node.js backend
│   ├── controllers/             # Business logic
│   │   ├── userController.js    # Auth & user management
│   │   ├── profileController.js # Profile CRUD
│   │   └── searchController.js  # Search & version control
│   ├── models/                  # Mongoose schemas
│   │   ├── userModel.js
│   │   ├── documentModel.js
│   │   ├── logbookModel.js
│   │   ├── profileModel.js
│   │   └── listProjectModel.js
│   ├── routes/                  # API routes
│   │   ├── userRoutes.js
│   │   ├── profileRoutes.js
│   │   └── searchRoutes.js
│   ├── middlewares/             # Express middlewares
│   │   ├── auth.js              # JWT authentication
│   │   ├── error.js             # Error handling
│   │   └── multer.js            # File upload
│   ├── utils/                   # Helper functions
│   │   ├── sendCookie.js        # Cookie management
│   │   └── dataUri.js           # Image processing
│   ├── data/
│   │   ├── database.js          # MongoDB connection
│   │   └── configpath.js        # Config management
│   ├── server.js                # Main server file
│   └── package.json
├── git.sh                       # Custom Git automation script
└── README.md                    # This file
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Cloudinary account
- SerpAPI key

### Environment Variables

Create `.env` file in `server/secret/`:
```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
GOOGLE_API_KEY=your_serpapi_key
```

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/Research-Sync.git
cd Research-Sync
```

2. **Install server dependencies**
```bash
cd server
npm install
```

3. **Install client dependencies**
```bash
cd ../client
npm install
```

4. **Start the backend server**
```bash
cd server
npm run dev
# Server runs on http://localhost:4000
```

5. **Start the frontend**
```bash
cd client
npm start
# Client runs on http://localhost:3000
```

## 🎮 Usage

### Creating a Research Project
1. Navigate to `/project` after logging in
2. Enter a unique room ID and project name
3. Click "Create Project" to initialize
4. Share the room ID with collaborators

### Collaborative Editing
1. Join a project room
2. Edit any of the 4 document segments
3. Changes sync in real-time with all collaborators
4. Use the rich text toolbar for formatting

### Version Control
1. Click "Log Document" button in the editor
2. Enter a descriptive commit message
3. View version history via "Display Log Book"
4. Browse all commits with timestamps

### Bibliographic Search
1. Navigate to `/search`
2. Enter research keywords
3. View Google Scholar results
4. Click "Read more" to access papers

## 🚀 API Endpoints

### Authentication
- `POST /api/v1/register` - Register new user
- `POST /api/v1/login` - Login user

### Profile Management
- `POST /api/v1/profile/new` - Create/update profile
- `GET /api/v1/profile/me` - Get user profile

### Project Management
- `POST /api/v1/storeProject` - Create new project
- `POST /api/v1/getProject` - Get user projects

### Search & Version Control
- `GET /api/v1/search?q=query` - Search Google Scholar
- `GET /api/v1/version/:documentId` - Get version history

## 🛠️ Custom Git Automation

The included `git.sh` script automates Git operations:

```bash
./git.sh "your commit message"
```

This script:
- Adds all changes
- Shows git status
- Commits with provided message
- Pushes to master branch
- Includes error handling at each step

## 🎨 UI/UX Highlights

- **Modern, responsive design** using Tailwind CSS
- **Intuitive navigation** with React Router
- **Real-time notifications** via React Toastify
- **Loading states** for all async operations
- **Beautiful landing page** with feature showcase
- **Professional dashboard** with service cards
- **Clean authentication** UI with social login options

## 🔒 Security Features

- **Password hashing** with bcrypt
- **JWT authentication** with HTTP-only cookies
- **Input validation** on both client and server
- **Protected routes** with authentication middleware
- **CORS configuration** for secure cross-origin requests
- **Environment variables** for sensitive data
- **Email validation** using validator.js

## 🌟 Future Enhancements

- Real-time commenting on document sections
- Plagiarism checker integration
- Citation management system
- Pre-publication showcase feature
- Advanced search filters
- Mobile app version
- Offline editing capabilities
- LaTeX equation support
- Team management features
- Admin dashboard

## 👥 Contributing

This is a research project. For contributions or collaborations, please reach out to the repository owner.

## 📝 License

This project is currently unlicensed. All rights reserved.

## 🙏 Acknowledgments

- **Quill.js** - Powerful rich text editor
- **Socket.IO** - Real-time communication library
- **MongoDB** - Flexible NoSQL database
- **Cloudinary** - Cloud image management
- **SerpAPI** - Academic search integration
- **React** - Modern UI framework

## 📞 Contact

For questions or collaboration opportunities, please contact through the platform's profile system.

---

**Built with ❤️ for the research community**

*Empowering researchers to collaborate, innovate, and discover together.*

