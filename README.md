# Cyber Crime Complaint Management System

A modern, full-stack, animated web application built for citizen complaint registration and case tracking.

## Technology Stack
- **Frontend**: React (Vite), TailwindCSS, Framer Motion, React Router DOM, React Hook Form
- **Backend**: Node.js, Express, MySQL2, JWT Auth, Bcrypt
- **Database**: MySQL

## Prerequisites
1. **Node.js** (v16+)
2. **MySQL Server** (Running locally on default port 3306)

## Setup Instructions

### 1. Database Configuration
1. Ensure your MySQL server is running.
2. Open your MySQL client (e.g., MySQL Workbench or CLI) and run:
   ```sql
   CREATE DATABASE IF NOT EXISTS cyber_crime_db;
   ```
3. Open `server/.env` and configure your database credentials if they differ from the defaults (user: `root`, no password).

### 2. Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```
   *Note: On first run, the server will automatically connect to MySQL and generate all required tables based on the schema, and create a default admin account.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Default Admin Credentials
- **Email**: `admin@cyberportal.gov`
- **Password**: `admin123`
- *Role: Admin*

## Features Implemented
- **Citizen Portal**: File complaints, view dashboard, track specific cases in real-time.
- **Admin Portal**: View system statistics, manage complaints, assign cases to officers, view audit logs.
- **Modern UI**: Dark theme, glassmorphism UI, soft neon shadows, interactive hover states.
- **Animations**: Page transitions, staggered lists, and interactive elements powered by Framer Motion.
- **Security**: JWT-based authentication and secure password hashing.
- **Database Architecture**: Complex multi-table schema properly handling 1:M and 1:1 relationships.
