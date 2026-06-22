# MEDIQUE - Clinic Appointment Booking & Live Queue Management System

MEDIQUE is a full-stack MERN web application designed to streamline clinic operations through appointment booking and live queue management.

The system supports three user roles:

* Patient
* Doctor
* Admin

Patients can book appointments and track queue status, doctors can manage their daily queue, and admins can oversee doctors, patients, appointments, and clinic activity.

---

## Features

### Patient Module

* User Registration & Login
* Browse Available Doctors
* Search Doctors by Name
* Filter Doctors by Specialty
* View Doctor Details
* Book Appointments
* Automatic Queue Token Generation
* View Live Queue Status
* View Upcoming & Past Appointments
* Cancel Appointments
* Update Patient Profile

### Doctor Module

* Doctor Login
* View Daily Dashboard
* View Today's Queue
* Call Next Patient
* Mark Consultation as Completed
* View Daily Statistics
* Update Doctor Profile

### Admin Module

* Admin Login
* Dashboard KPIs
* Manage Doctors (CRUD)
* View All Patients
* View Patient Details & Appointment History
* View All Appointments
* Filter Appointments
* Monitor Doctor Queues
* Update Admin Profile

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap / Tailwind CSS
* React Toastify

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

### Database

* MongoDB Atlas

---

## Project Structure

```text
MEDIQUE/

├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── routes/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .env.example
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/medique.git
cd medique
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start Backend:

```bash
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start Frontend:

```bash
npm run dev
```

Application runs on:

```text
http://localhost:5173
```

---

## Authentication

MEDIQUE uses:

* JWT Authentication
* Password Hashing using bcryptjs
* Role-Based Authorization

Supported Roles:

* patient
* doctor
* admin

Protected routes ensure users only access features assigned to their role.

---

## Database Models

### User

```javascript
{
  name,
  email,
  password,
  role,
  phone
}
```

### Doctor

```javascript
{
  userId,
  specialty,
  experience,
  fee,
  availabilityDays,
  timeSlots,
  status
}
```

### Appointment

```javascript
{
  patientId,
  doctorId,
  appointmentDate,
  timeSlot,
  tokenNumber,
  status
}
```

---

## Queue Management

Appointment statuses:

* waiting
* in_progress
* completed
* cancelled

Queue Token Example:

```text
A-01
A-02
A-03
```

Doctors can:

* Call Next Patient
* Mark Patient Done

Patients can:

* Track Live Queue Position
* View Patients Ahead
* Monitor Queue Status

---

## Test Accounts

### Admin

```text
Email: admin@test.com
Password: 123456
```

### Doctor

```text
Email: doctor@test.com
Password: 123456
```

### Patient

```text
Email: patient@test.com
Password: 123456
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Patient

```http
GET    /api/doctors
GET    /api/doctors/:id
POST   /api/appointments
GET    /api/patient/appointments
PATCH  /api/appointments/:id/cancel
```

### Doctor

```http
GET    /api/doctor/dashboard
GET    /api/doctor/queue
PATCH  /api/doctor/queue/call-next
PATCH  /api/doctor/appointments/:id/mark-done
```

### Admin

```http
GET    /api/admin/dashboard
GET    /api/admin/doctors
POST   /api/admin/doctors
PATCH  /api/admin/doctors/:id
DELETE /api/admin/doctors/:id
GET    /api/admin/appointments
GET    /api/admin/patients
```

---

## Deployment

### Frontend

Deploy on:

* Vercel

### Backend

Deploy on:

* Render

### Database

Use:

* MongoDB Atlas

---

## Assignment Deliverables

* MERN Stack Application
* MongoDB Database Integration
* JWT Authentication
* Role-Based Access Control
* Appointment Booking System
* Live Queue Management
* Admin Dashboard
* Doctor Management
* Patient Management
* Responsive User Interface

---

## Author

Ali Hassan

Intern Developer Assignment - MEDIQUE

---

## License

This project was developed for educational and internship evaluation purposes only.
