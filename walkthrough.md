# Cyber Crime Complaint Management System - Implementation Walkthrough

The complete full-stack "Cyber Crime Complaint Management System" has been successfully generated. As requested, all source code has been written without placeholders, incorporating a professional dark theme, glassmorphism, and smooth animations.

## System Architecture

> [!NOTE]
> The project is split into two directories: `client` (React Frontend) and `server` (Node.js Backend). 

### Backend Implementation (`/server`)
- **Node.js & Express**: Provides a robust REST API.
- **MySQL Integration**: A custom `db.js` file handles the connection pool using `mysql2/promise`. It features an automated schema initializer that automatically generates the `CITIZEN`, `ADMIN`, `OFFICER`, `COMPLAINT`, `CASES`, `STATUS_RECORD`, and `AUDIT_LOG` tables exactly as requested.
- **Authentication**: JWT and bcrypt are used to securely handle login and registration for Citizens and Admins.
- **API Routes**:
  - `/api/auth`: Handles login and registration.
  - `/api/complaints`: Allows citizens to file and retrieve complaints.
  - `/api/cases`: Provides public case tracking.
  - `/api/admin`: Protected routes for fetching dashboard stats, assigning officers, and reviewing audit logs.

### Frontend Implementation (`/client`)
- **React + Vite**: Bootstrapped for maximum performance.
- **TailwindCSS**: Configured with a custom theme utilizing CSS variables in `index.css` for a consistent dark mode design.
  - **Colors**: Background (`#0B1120`), Surface (`#1E293B`), Accents (`#3B82F6` and `#06B6D4`).
  - **Glassmorphism**: Achieved via the `.glass-card` utility class utilizing backdrop-blur and soft borders.
- **Framer Motion**: Implemented throughout the app for smooth page entry transitions, staggered list animations, and interactive hover states.
- **Pages Built**:
  - `Home.tsx`: Hero section with animated grid background and CTAs.
  - `Login.tsx` & `Register.tsx`: Secure, responsive forms with floating labels.
  - `Dashboard.tsx`: Animated statistic counters and recent complaints table.
  - `FileComplaint.tsx`: Multi-step form with dynamic progress tracking.
  - `TrackCase.tsx`: Public case tracking with an animated vertical timeline of status updates.
  - `AdminDashboard.tsx`, `ManageComplaints.tsx`, `AuditLog.tsx`: Comprehensive administrative interfaces for managing the system lifecycle.

## How to Run the Application

> [!IMPORTANT]
> Ensure you have a local MySQL server running before starting the Node.js backend.

1. **Database Setup**
   Open your MySQL client and create the database:
   ```sql
   CREATE DATABASE IF NOT EXISTS cyber_crime_db;
   ```
   *(If you use a password for `root`, update `server/.env` accordingly).*

2. **Start the Backend**
   ```bash
   cd server
   npm run dev
   ```
   *The console will log "Database schema initialized successfully" and generate a default admin account (`admin@cyberportal.gov` / `admin123`).*

3. **Start the Frontend**
   Open a new terminal window:
   ```bash
   cd client
   npm run dev
   ```

## Verification

- The backend automatically handles schema creation and database validation on boot.
- The UI responds perfectly across mobile and desktop viewports, delivering the requested "professional government-grade cyber portal" aesthetics.
