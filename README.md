# 🏥 HealthBridge - Hospital Management System

HealthBridge is a Hospital Management System developed to simplify hospital administration through a secure web application. It allows administrators to manage patients, doctors, appointments, medical reports, dashboard analytics, and AI-powered healthcare assistance from a single platform.

---

# 🚀 Features

## 🔐 Authentication
- Secure Admin Login
- JWT Authentication
- Protected API Routes
- Secure Logout

---

## 👨‍⚕️ Patient Management
- Register Patients
- View All Patients
- Update Patient Details
- Delete Patient Records
- Email Notification on Registration
- Search Patients

---

## 👨‍⚕️ Doctor Management
- View Doctors
- Doctor Profiles
- Specialization
- Experience
- Consultation Fee
- Availability Status
- Search Doctors

---

## 📅 Appointment Management
- Book Appointments
- Manage Appointments
- Update Appointment Status
- Delete Appointments
- Upload Medical Reports (PDF/Image)
- Download Medical Reports
- Search Appointments

---

## 📊 Dashboard
- Total Patients
- Total Doctors
- Total Appointments
- Pending Appointments
- Completed Appointments
- Cancelled Appointments
- Recent Appointments
- Appointment Analytics (Chart.js)

---

## 🤖 AI Health Assistant
- Powered by Google Gemini AI
- Answers General Health Questions
- User Friendly AI Interface

---

## 📧 Email Notifications
Automatically sends registration confirmation emails to newly registered patients using Nodemailer.

---

## 📂 Medical Reports
- Upload Reports
- Download Reports
- Secure File Storage

---

## 📱 Responsive Design
- Mobile Friendly
- Tablet Friendly
- Desktop Friendly

---

# 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JWT (JSON Web Token)

### AI
- Google Gemini API

### Email
- Nodemailer

### Charts
- Chart.js

### File Upload
- Multer

---

# 📂 Project Structure

```
HealthBridge
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   ├── dashboardController.js
│   ├── patientController.js
│   ├── doctorController.js
│   ├── appointmentController.js
│   └── aiController.js
│
├── middleware
│   ├── auth.js
│   └── upload.js
│
├── models
│   ├── Admin.js
│   ├── Patient.js
│   ├── Doctor.js
│   └── Appointment.js
│
├── routes
│   ├── authRoutes.js
│   ├── dashboardRoutes.js
│   ├── patientRoutes.js
│   ├── doctorRoutes.js
│   ├── appointmentRoutes.js
│   └── aiRoutes.js
│
├── services
│   ├── aiService.js
│   └── emailService.js
│
├── uploads
│
├── public
│   ├── css
│   ├── js
│   └── images
│
├── views
│
├── .env
├── package.json
├── server.js
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/HealthBridge.git
```

---

## Move into Project

```bash
cd HealthBridge
```

---

## Install Dependencies

```bash
npm install
```

---

## Create .env File

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_gmail_app_password

GEMINI_API_KEY=your_gemini_api_key
```

---

## Run Project

```bash
npm start
```

or

```bash
node server.js
```

---

# 👤 Default Admin

Create the first admin by visiting:

```
http://localhost:3000/create-admin
```

Then login using:

```
Email:
admin@healthbridge.com

Password:
admin123
```

---

# 🔒 Security

- JWT Authentication
- Protected API Routes
- Password Hashing using bcrypt
- Environment Variables
- Secure MongoDB Connection

---

# 📌 Future Improvements

- Patient Portal
- Doctor Portal
- Prescription Management
- Online Payments
- SMS Notifications
- Video Consultation
- Multi Admin Support