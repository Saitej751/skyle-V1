```
# SKYLE - Freelancer Marketplace (MERN Stack)

## Project Overview

SKYLE is a Freelancer Marketplace web application developed using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The platform connects Clients and Freelancers, allowing clients to post projects and freelancers to submit proposals for those projects.

The application provides user authentication, project management, proposal submission, and dashboard functionalities.

------------------------------------------------------------
TECHNOLOGY STACK
------------------------------------------------------------

Frontend:
- React.js
- React Router DOM
- Axios
- Bootstrap

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- BcryptJS

------------------------------------------------------------
FEATURES
------------------------------------------------------------

Authentication Module
---------------------
- User Registration
- User Login
- Password Encryption
- JWT Token Generation
- Role Based Users (Client / Freelancer)

Project Module
--------------
- Create Project
- View Projects
- View Single Project
- Update Project
- Delete Project

Proposal Module
---------------
- Submit Proposal
- View Proposals
- Accept Proposal
- Reject Proposal

Dashboard Module
----------------
Freelancer Dashboard:
- Total Proposals
- Accepted Proposals
- Rejected Proposals
- Pending Proposals

------------------------------------------------------------
BACKEND FOLDER STRUCTURE
------------------------------------------------------------

server
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   ├── projectController.js
│   ├── proposalController.js
│   └── dashboardController.js
│
├── middleware
│   └── authMiddleware.js
│
├── models
│   ├── User.js
│   ├── Project.js
│   └── Proposal.js
│
├── routes
│   ├── authRoutes.js
│   ├── projectRoutes.js
│   ├── proposalRoutes.js
│   └── dashboardRoutes.js
│
├── .env
├── package.json
├── package-lock.json
└── server.js

------------------------------------------------------------
FRONTEND FOLDER STRUCTURE
------------------------------------------------------------

client
│
├── public
│
├── src
│   │
│   ├── components
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   └── ProposalCard.jsx
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Projects.jsx
│   │   ├── CreateProject.jsx
│   │   └── ProposalForm.jsx
│   │
│   ├── services
│   │   ├── AuthService.js
│   │   ├── ProjectService.js
│   │   └── ProposalService.js
│   │
│   ├── App.js
│   └── index.js
│
├── package.json
└── package-lock.json

------------------------------------------------------------
DATABASE COLLECTIONS
------------------------------------------------------------

Users Collection
----------------

{
  "name": "Prasanna",
  "email": "prasanna@gmail.com",
  "password": "Encrypted Password",
  "role": "freelancer",
  "phone": "9876543210",
  "bio": "Frontend Developer",
  "skills": [],
  "rating": 0
}

Projects Collection
-------------------

{
  "title": "Freelancer Marketplace Website",
  "description": "Need MERN Developer",
  "budget": 20000,
  "skillsRequired": ["React", "NodeJS", "MongoDB"],
  "deadline": "2026-08-30",
  "status": "Open"
}

Proposals Collection
--------------------

{
  "projectId": "PROJECT_ID",
  "freelancerId": "USER_ID",
  "bidAmount": 12000,
  "coverLetter": "I can complete this project."
}

------------------------------------------------------------
BACKEND SETUP
------------------------------------------------------------

Step 1: Create Server Folder

mkdir server
cd server

Step 2: Initialize Project

npm init -y

Step 3: Install Dependencies

npm install express
npm install mongoose
npm install cors
npm install dotenv
npm install bcryptjs
npm install jsonwebtoken

Step 4: Install Nodemon

npm install nodemon --save-dev

------------------------------------------------------------
PACKAGE.JSON SCRIPTS
------------------------------------------------------------

"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}

------------------------------------------------------------
RUN BACKEND SERVER
------------------------------------------------------------

npm run dev

Expected Output:

MongoDB Connected
Server Running on Port 5000

------------------------------------------------------------
FRONTEND SETUP
------------------------------------------------------------

Step 1: Create React App

npx create-react-app client

Step 2: Move to Client Folder

cd client

Step 3: Install Dependencies

npm install axios
npm install react-router-dom
npm install bootstrap

------------------------------------------------------------
RUN FRONTEND
------------------------------------------------------------

npm start

Expected Output:

Compiled Successfully

http://localhost:3000

------------------------------------------------------------
API ENDPOINTS
------------------------------------------------------------

AUTHENTICATION
--------------

Register User

POST
http://localhost:5000/api/auth/register

Login User

POST
http://localhost:5000/api/auth/login

------------------------------------------------------------

PROJECTS
--------

Create Project

POST
http://localhost:5000/api/projects

Get All Projects

GET
http://localhost:5000/api/projects

Get Project By ID

GET
http://localhost:5000/api/projects/:id

Update Project

PUT
http://localhost:5000/api/projects/:id

Delete Project

DELETE
http://localhost:5000/api/projects/:id

------------------------------------------------------------

PROPOSALS
---------

Create Proposal

POST
http://localhost:5000/api/proposals

Get All Proposals

GET
http://localhost:5000/api/proposals

Get Proposals By Project

GET
http://localhost:5000/api/proposals/project/:projectId

Accept Proposal

PUT
http://localhost:5000/api/proposals/accept/:id

Reject Proposal

PUT
http://localhost:5000/api/proposals/reject/:id

------------------------------------------------------------

DASHBOARD
---------

Freelancer Dashboard

GET
http://localhost:5000/api/dashboard/freelancer/:id

------------------------------------------------------------
HOW TO RUN COMPLETE PROJECT
------------------------------------------------------------

Terminal 1 (Backend)

cd server
npm install
npm run dev

Terminal 2 (Frontend)

cd client
npm install
npm start

------------------------------------------------------------
FUTURE ENHANCEMENTS
------------------------------------------------------------

- Client Dashboard
- Freelancer Dashboard UI
- Project Search
- Skill Based Filtering
- Profile Management
- Real-Time Messaging
- Notifications
- Ratings and Reviews
- Payment Integration
- Admin Panel

------------------------------------------------------------
PROJECT WORKFLOW
------------------------------------------------------------

Client Registration/Login
            |
            v
      Create Project
            |
            v
     Project Posted
            |
            v
 Freelancer Views Projects
            |
            v
     Submit Proposal
            |
            v
  Proposal Stored in MongoDB
            |
            v
 Client Reviews Proposal
            |
            +------------+
            |            |
            v            v
        Accept       Reject
            |
            v
      Dashboard Updated

------------------------------------------------------------
DEVELOPED BY
------------------------------------------------------------

Prasanna Chukka

SKYLE - Freelancer Marketplace

Frontend : React.js
Backend  : Node.js + Express.js
Database : MongoDB
Authentication : JWT + BcryptJS

Year : 2026
```
