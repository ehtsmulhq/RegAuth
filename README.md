# Registration & Authentication Application

A session-based authentication web application featuring user registration with personal details, secure login functionality, protected routes, and an admin dashboard with full user management capabilities (Create, Read, Update, Delete).


## 👤 Author

**Ehatasam Haque Adib**  
📧 Email: ehatasamul.haque.adib@gmail.com

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [API Routes](#api-routes)
- [Database Schema](#database-schema)
- [Pages](#pages)
- [Security Notes](#security-notes)

---

## 🔍 Overview

This application provides a complete user management system with:

- User registration and authentication
- Protected user dashboard
- Admin panel for managing users (CRUD operations)
- Session-based authentication

---

## ✨ Features

### User Features

- **Registration**: Create a new account with personal information
- **Login**: Authenticate with email and password
- **Dashboard**: View personal information after login
- **Logout**: Securely end the session

### Admin Features

- **Admin Login**: Separate login for administrators
- **User Management**: View all registered users in a table
- **Edit Users**: Update user's first name, last name, address, and date of birth
- **Delete Users**: Remove users from the system

---

## 🛠 Tech Stack

| Technology                  | Purpose              |
| --------------------------- | -------------------- |
| **Node.js**                 | Runtime environment  |
| **Express.js v5.1.0**       | Web framework        |
| **MongoDB**                 | NoSQL database       |
| **Mongoose v8.19.2**        | MongoDB ODM          |
| **express-session v1.18.2** | Session management   |
| **body-parser v2.2.0**      | Request body parsing |

---

## 📁 Project Structure

```
Reg Form/
├── server.js           # Main server file with all routes
├── package.json        # Project dependencies and metadata
├── landing.html        # Landing/Welcome page
├── index.html          # User registration form
├── login.html          # User login page
├── admin-login.html    # Admin login page
├── admin.html          # Admin dashboard
├── Content.txt         # Project requirements/notes
└── public/             # Static files directory (empty)
```

---

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)

### Steps

1. **Navigate to the project directory**

   ```bash
   cd "Reg Form"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on `mongodb://127.0.0.1:27017`

4. **Start the server**

   ```bash
   node server.js
   ```

5. **Access the application**
   Open your browser and navigate to: `http://localhost:3000`

---

## ⚙️ Configuration

### MongoDB Connection

```javascript
mongoose.connect("mongodb://127.0.0.1:27017/registrationdb");
```

- **Database Name**: `registrationdb`
- **Host**: `127.0.0.1`
- **Port**: `27017`

### Session Configuration

```javascript
app.use(
  session({
    secret: "simpleSecret",
    resave: false,
    saveUninitialized: false,
  }),
);
```

### Admin Credentials (Hardcoded)

| Username | Password |
| -------- | -------- |
| `admin`  | `1234`   |

> ⚠️ **Warning**: Change these credentials in production!

---

## 🔗 API Routes

### Public Routes

| Method | Route       | Description         |
| ------ | ----------- | ------------------- |
| `GET`  | `/`         | Landing page        |
| `GET`  | `/register` | Registration form   |
| `GET`  | `/login`    | Login page          |
| `POST` | `/register` | Submit registration |
| `POST` | `/login`    | Submit login        |
| `GET`  | `/logout`   | Logout user/admin   |

### Protected User Routes

| Method | Route        | Description    | Auth Required |
| ------ | ------------ | -------------- | ------------- |
| `GET`  | `/dashboard` | User dashboard | User Session  |

### Admin Routes

| Method   | Route               | Description          | Auth Required |
| -------- | ------------------- | -------------------- | ------------- |
| `GET`    | `/admin-login`      | Admin login page     | No            |
| `POST`   | `/admin/login`      | Submit admin login   | No            |
| `GET`    | `/admin`            | Admin dashboard      | Admin Session |
| `GET`    | `/admin/users`      | Get all users (JSON) | Admin Session |
| `DELETE` | `/admin/delete/:id` | Delete user by ID    | Admin Session |
| `PUT`    | `/admin/update/:id` | Update user by ID    | Admin Session |

---

## 🗄️ Database Schema

### User Model

```javascript
const userSchema = new mongoose.Schema({
  fname: String, // First Name
  lname: String, // Last Name
  address: String, // Address
  gender: String, // Gender (Male/Female/Other)
  dob: String, // Date of Birth
  email: String, // Email Address
  password: String, // Password (plain text - NOT recommended for production)
});
```

### Collection

- **Collection Name**: `users`
- **Database**: `registrationdb`

---

## 📄 Pages

### 1. Landing Page (`/`)

- Welcome message
- Links to Register and Login

### 2. Registration Page (`/register`)

Form fields:
| Field | Type | Required |
|-------|------|----------|
| First Name | Text | Yes |
| Last Name | Text | No |
| Address | Textarea | Yes |
| Gender | Radio (Male/Female/Other) | Yes |
| Date of Birth | Date | No |
| Email | Email | Yes |
| Password | Password | Yes |

### 3. Login Page (`/login`)

Form fields:
| Field | Type | Required |
|-------|------|----------|
| Email | Email | Yes |
| Password | Password | Yes |

### 4. User Dashboard (`/dashboard`)

- Displays welcome message with user's first name
- Shows user's email
- Logout link

### 5. Admin Login Page (`/admin-login`)

Form fields:
| Field | Type | Required |
|-------|------|----------|
| Username | Text | Yes |
| Password | Password | Yes |

### 6. Admin Dashboard (`/admin`)

Features:

- Table displaying all registered users
- Edit button for each user (prompts for new values)
- Delete button for each user (with confirmation)

---

## 🔒 Security Notes

> ⚠️ **This application is for educational purposes. The following security improvements are recommended for production:**

1. **Password Hashing**: Currently passwords are stored in plain text. Use `bcrypt` for hashing.

2. **Session Secret**: Change `'simpleSecret'` to a strong, random secret.

3. **Admin Credentials**: Store admin credentials securely (environment variables or database).

4. **Input Validation**: Add server-side validation for all inputs.

5. **HTTPS**: Use HTTPS in production.

6. **Environment Variables**: Use `.env` file for sensitive configuration.

7. **Rate Limiting**: Implement rate limiting to prevent brute force attacks.

8. **CSRF Protection**: Add CSRF tokens to forms.

---

## 📝 Usage Examples

### Register a New User

1. Navigate to `http://localhost:3000/register`
2. Fill in the registration form
3. Click "Register"
4. You will see a success message with a link to login

### Login as User

1. Navigate to `http://localhost:3000/login`
2. Enter your registered email and password
3. Click "Login"
4. You will be redirected to your dashboard

### Admin Operations

1. Navigate to `http://localhost:3000/admin-login`
2. Login with username: `admin`, password: `1234`
3. View all users in the table
4. Click "Edit" to modify user details
5. Click "Delete" to remove a user

---

## 📦 Dependencies

```json
{
  "body-parser": "^2.2.0",
  "express": "^5.1.0",
  "express-session": "^1.18.2",
  "mongoose": "^8.19.2"
}
```

---

## 🤝 License

ISC License

---

## 📞 Support

For issues or questions, please create an issue in the repository.

