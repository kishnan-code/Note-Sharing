# Notes Sharing (Null and Beyond)

A full-stack web application for sharing educational notes. Teachers can upload notes, and everyone can view and download them without needing an account.

## Features

*   **Public Access:** Anyone can view and download notes without logging in.
*   **Teacher Dashboard:** Secure login for teachers to upload and manage their notes.
*   **Note Management:** Upload notes with titles, subjects, types (Notes, Question Paper, etc.), and descriptions.
*   **File Support:** Supports PDF, DOCX, and Image formats.
*   **Image Previews:** Automatically displays previews for image-based notes.
*   **Search & Filter:** Filter notes by date, month, and year, or search by title/subject.
*   **Authentication:** Secure registration and login system. All new users are registered as **Teachers** by default.
*   **Password Recovery:** Forgot and Reset Password functionality via email (simulated in console for dev).
*   **Responsive Design:** Fully optimized for mobile and desktop devices.

## Prerequisites

*   Node.js installed
*   MongoDB Atlas account (or local MongoDB)

## Setup and Installation

1.  **Install Dependencies**
    Open a terminal in the project root and run:
    ```bash
    npm install
    ```

2.  **Configure Environment Variables**
    Open the `.env` file in the root directory.
    Ensure it has the following keys:
    ```env
    PORT=3000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    ```

3.  **Run the Server**
    ```bash
    npm start
    ```
    Or for development with auto-restart:
    ```bash
    npm run dev
    ```

4.  **Access the Application**
    Open your browser and go to: `http://localhost:3000`

## Usage Guide

### 1. View Notes (Public)
*   Go to the home page or click "Notes".
*   Browse available notes.
*   Use the filters to find specific content.
*   Click "Download" to save the file.

### 2. Register & Login (Teachers)
*   Go to `Register` to create a new account. You will automatically be assigned the **Teacher** role.
*   Login with your credentials.
*   If you forget your password, use the "Forgot Password?" link on the login page.

### 3. Upload Notes
*   Login to your account.
*   Click "Upload" in the navigation bar.
*   Fill in the details and select your file.
*   Click "Upload".

### 4. Manage Notes
*   You can delete notes that you have uploaded directly from the Notes page.

## Project Structure

*   `server.js`: Main entry point.
*   `config/db.js`: Database connection logic.
*   `models/`: Mongoose schemas (User, Note).
*   `routes/`: API routes (Auth, Notes).
*   `controllers/`: Request logic.
*   `middleware/`: Auth verification and File upload handling.
*   `public/`: Frontend files (HTML, CSS, JS).
*   `uploads/`: Directory where uploaded files are stored.

## Dependencies

*   bcryptjs
*   cors
*   dotenv
*   express
*   jsonwebtoken
*   mongoose
*   multer
*   nodemailer
*   nodemon
