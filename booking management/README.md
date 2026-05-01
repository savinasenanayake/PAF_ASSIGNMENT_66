# Smart Campus Hub - Admin Dashboard

This project consists of a React frontend and a Spring Boot backend to manage campus resource bookings.

## Tech Stack
- **Frontend**: React (Vite), Axios, Lucide Icons, Recharts, Framer Motion
- **Backend**: Spring Boot, Spring Data MongoDB, Lombok
- **Database**: MongoDB (Local)

## Configuration
- **Database**: `mongodb://localhost:27017/Campus`
- **Collection**: `booking`
- **Backend Port**: `8081`
- **Frontend Port**: `5173` (Vite default)

## Getting Started

### 1. Backend
Navigate to the `backend` directory:
```bash
cd backend
mvn spring-boot:run
```

### 2. Frontend
Navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```

## Features
- **Real-time Statistics**: Overview of total, pending, approved, and rejected bookings.
- **Interactive Charts**: Visual distribution of bookings and status overview.
- **Booking Management**: Approve, reject, or delete bookings directly from the dashboard.
- **Search & Filter**: Quickly find bookings by user, resource, or purpose.
- **Premium Design**: Modern dark theme with glassmorphism effects and smooth animations.
