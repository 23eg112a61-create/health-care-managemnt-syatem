# Hospital / Clinic Management System (Production-Ready Starter)

Complete full-stack HMS project with React + Tailwind frontend and Node.js + Express + MongoDB backend.

## 1) Project Overview

A Hospital/Clinic Management System centralizes healthcare operations:
- patient onboarding and profile management
- doctor management and specialization tracking
- appointment lifecycle (book/confirm/complete/cancel)
- prescriptions and medical reports
- billing and invoice tracking
- role-based dashboards and analytics

### Real-world use cases
- multi-role hospital staff portal (admin, doctor, receptionist)
- patient self-service app for appointments and prescriptions
- front-desk billing and visit coordination
- admin monitoring with KPIs (patient count, appointments, revenue)

### User roles
- `ADMIN`: manage users, doctors, patients, appointments, billing, analytics
- `DOCTOR`: manage appointments, add/update prescriptions, upload reports
- `PATIENT`: book appointments, see prescriptions, see invoices
- `RECEPTIONIST`: front-desk operations (appointments + billing + notifications)

### System architecture
- Client-Server architecture
- React SPA frontend (Axios + React Router)
- REST API backend (Express controllers/routes/middleware)
- MongoDB persistence with Mongoose ODM

## 2) Tech Stack

### Frontend
- HTML + CSS + Tailwind CSS
- React (functional components + hooks)
- React Router
- Axios

### Backend
- Node.js
- Express.js
- JWT auth + RBAC middleware

### Database
- MongoDB + Mongoose

## 3) Scalable Folder Structure

```txt
react-frontend/
  src/
    assets/
    components/
    hooks/
    pages/
      Admin/
      Doctor/
      Patient/
      Receptionist/
      Auth/
    routes/
    services/
      api.js
      authService.js
      appointmentService.js
      billingService.js
      analyticsService.js
      notificationService.js
    utils/
  backend/
    config/
      db.js
    controllers/
    models/
    routes/
    middleware/
    utils/
    uploads/reports/
    app.js
    server.js
    package.json
    .env.example
```

## 4) Frontend Features Included
- Login/Register (role-based)
- Dashboards for Admin, Doctor, Patient, Receptionist
- Appointment booking and management
- Billing page with status filter
- API integration using Axios instance
- Responsive Tailwind UI with reusable cards/layout
- Environment-based backend URL via `VITE_API_BASE_URL`

## 5) Backend Features Included
- JWT authentication (`/api/auth/login`, `/api/auth/register`)
- Role-based access control middleware
- CRUD APIs for doctor, patient, appointment, billing
- Prescription APIs
- Notifications APIs
- Analytics APIs
- File upload endpoint for medical reports (multer)
- Pagination + search/filter support
- Centralized error handling

## 6) Database Design (Mongoose)

Collections and relationships:
- `User`: base identity + role
- `Doctor`: references `User`
- `Patient`: references `User`
- `Appointment`: references patient `User` + doctor `User`
- `Prescription`: references patient + doctor
- `Billing`: references patient + optional appointment
- `Notification`: references `User`

Sample data script:
- `backend/utils/seedSampleData.js`
- creates admin, doctor, patient, one appointment, one invoice

## 7) API Endpoints (Implemented)

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Users
- `GET /api/users/me`
- `GET /api/users`
- `GET /api/users/doctor`
- `GET /api/users/patient`
- `DELETE /api/users/:id`

### Doctors
- `GET /api/doctors`
- `POST /api/doctors`
- `PUT/PATCH /api/doctors/:id`
- `DELETE /api/doctors/:id`

### Patients
- `GET /api/patients`
- `POST /api/patients`
- `PUT/PATCH /api/patients/:id`
- `DELETE /api/patients/:id`

### Appointments
- `POST /api/appointment/book`
- `GET /api/appointment/all`
- `PUT/PATCH /api/appointment/update/:id`
- `DELETE /api/appointment/cancel/:id`
- `POST /api/appointment/upload-report/:id` (form-data: `report`)

### Prescriptions
- `POST /api/prescription/add`
- `GET /api/prescription/all`
- `PUT/PATCH /api/prescription/update/:id`

### Billing
- `GET /api/billing`
- `POST /api/billing`
- `PUT/PATCH /api/billing/:id`
- `DELETE /api/billing/:id`

### Notifications & Analytics
- `GET /api/notifications`
- `PATCH /api/notifications/:id/read`
- `GET /api/analytics/dashboard`

## 8) UI Assets (royalty-free placeholders)

Use these free sources:
- Photos/doctor avatars: [https://picsum.photos](https://picsum.photos)
- Healthcare illustrations: [https://undraw.co/illustrations](https://undraw.co/illustrations)
- Icons: [https://lucide.dev](https://lucide.dev)
- Pexels medical photos: [https://www.pexels.com/search/hospital/](https://www.pexels.com/search/hospital/)

Example dummy avatar URL:
- `https://i.pravatar.cc/150?img=12`

## 9) Advanced Features Covered
- Search/filter (users, doctors, patients, billing status)
- Pagination (`page`, `limit` query params)
- Notifications collection + APIs
- File upload for reports (`multer`)
- Dashboard analytics endpoint

## 10) Security Implemented
- Password hashing with `bcryptjs`
- JWT auth and protected routes
- Role-based authorization
- `helmet`, `cors`, `xss-clean`, `hpp`, `mongo-sanitize`
- Rate limiting for `/api/*`

## 11) Testing

### Postman API testing
1. Register user
2. Login and copy token
3. Set `Authorization: Bearer <token>`
4. Test CRUD routes for each role
5. Test file upload with `form-data`
6. Import collection: `postman/HMS.postman_collection.json`

### Frontend testing basics
- manually test login flows per role
- route protection checks
- API failure toasts
- responsive checks in browser devtools

## Docker Quick Start

Run full stack (MongoDB + backend + frontend):

```bash
docker compose up --build
```

Access:
- Frontend: `http://localhost:8080`
- Backend: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017`

Stop services:

```bash
docker compose down
```

Stop and remove DB volume:

```bash
docker compose down -v
```

## 12) Deployment

### MongoDB Atlas
1. Create Atlas cluster
2. Whitelist IP + create DB user
3. Set backend `MONGO_URI` to Atlas connection string

### Backend (Render/Railway)
1. Deploy `backend` as Node service
2. Set env vars from `.env.example`
3. Start command: `npm start`

### Frontend (Vercel/Netlify)
1. Deploy root project
2. Build command: `npm run build`
3. Set env var: `VITE_API_BASE_URL=<backend-url>`

## 13) Step-by-Step Execution

### Backend
```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

### Frontend
```bash
npm install
echo VITE_API_BASE_URL=http://localhost:5000 > .env
npm run dev
```

### Optional seed
```bash
cd backend
npm run seed
```

## 14) Sample API Responses

### Login success
```json
{
  "success": true,
  "token": "eyJhbGciOi...",
  "user": {
    "_id": "65fabc...",
    "name": "System Admin",
    "email": "admin@hms.com",
    "role": "ADMIN"
  }
}
```

### List appointments
```json
{
  "success": true,
  "data": [
    {
      "_id": "65fa...",
      "status": "CONFIRMED",
      "appointmentDate": "2026-03-25T09:00:00.000Z"
    }
  ],
  "pagination": { "page": 1, "limit": 10, "total": 1, "pages": 1 }
}
```

### Validation / auth error
```json
{
  "success": false,
  "message": "Unauthorized. Token missing."
}
```

## Code Quality Notes
- modular controllers/routes/middleware
- beginner-friendly naming and flow
- reusable services/components
- centralized error handling and response consistency
