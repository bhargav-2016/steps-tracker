# Steps Tracker (MEAN Stack)

This is a full-stack web application built with the MEAN (MongoDB, Express, Angular, Node.js) stack. It allows users to sign up, log in, and track their daily step counts.

## Features

-   User authentication (Signup/Login) with JWT.
-   CRUD operations for daily step entries.
-   Protected API routes on the backend.
-   Weekly step total calculation on the frontend.
-   Responsive UI built with Angular and Tailwind CSS.

## Folder Structure

```
/
├── backend/         # Express.js REST API
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
└── frontend/        # Angular UI
    ├── src/
    │   ├── app/
    │   ├── environments/
    │   ├── index.html
    │   ├── main.ts
    │   └── styles.css
    ├── angular.json
    └── package.json
```

---

## Prerequisites

-   [Node.js and npm](https://nodejs.org/) (v18 or later)
-   [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)
-   [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally, or a MongoDB Atlas account.

---

## Installation & Setup

### 1. Backend (Express.js)

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file in the backend directory and add the following:
# MONGO_URI=mongodb://localhost:27017/stepstracker
# JWT_SECRET=your_jwt_secret_key_here
```

### 2. Frontend (Angular)

*This project uses standalone components and Tailwind CSS. The provided files are ready to be used.*

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

---

## Running the Application

1.  **Start MongoDB**: Make sure your local MongoDB server is running.
2.  **Start the Backend**: Open a terminal in the `backend` directory and run:
    ```bash
    npm start
    ```
    The backend server will start on `http://localhost:3000`.

3.  **Start the Frontend**: Open a second terminal in the `frontend` directory and run:
    ```bash
    ng serve
    ```
    The Angular app will be available at `http://localhost:4200`.

---

## Deployment Instructions

### Connecting to MongoDB Atlas

1.  Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2.  Go to **Database Access** and create a new database user with a secure password.
3.  Go to **Network Access** and add your IP address (or `0.0.0.0/0` for access from anywhere, less secure).
4.  Go back to your cluster's **Overview** and click **Connect**.
5.  Choose "Connect your application" and copy the connection string.
6.  Replace `<password>` with your database user's password.
7.  Update the `MONGO_URI` in your backend's environment variables with this new connection string.

### Backend on Render

1.  Push your code to a GitHub repository.
2.  Go to [Render](https://render.com/) and create a new "Web Service".
3.  Connect your GitHub repository.
4.  Configure the service:
    -   **Name**: `steps-tracker-backend` (or your choice)
    -   **Root Directory**: `backend`
    -   **Runtime**: Node
    -   **Build Command**: `npm install`
    -   **Start Command**: `npm start`
5.  Go to the "Environment" tab and add your environment variables (`MONGO_URI`, `JWT_SECRET`). Use your MongoDB Atlas URI here.
6.  Click "Create Web Service". Render will deploy your backend.

### Frontend on Vercel

1.  Push your code to a GitHub repository (can be the same one).
2.  Go to [Vercel](https://vercel.com/) and create a new project.
3.  Import your GitHub repository.
4.  Configure the project:
    -   **Framework Preset**: Angular
    -   **Root Directory**: `frontend`
5.  Go to the "Environment Variables" section and add one variable:
    -   **Name**: `NG_APP_API_URL`
    -   **Value**: The URL of your deployed Render backend (e.g., `https://steps-tracker-backend.onrender.com`).
6.  Click "Deploy". Vercel will build and deploy your Angular application. It will automatically connect to your live backend.
