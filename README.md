# J-K Gadzama LLP - Digital Portfolio & CMS

![Deployment Status](https://github.com/bibi231/regal-portfolio/actions/workflows/deploy.yml/badge.svg)

A premium, high-performance digital portfolio and Content Management System (CMS) for J-K Gadzama LLP, a premier Nigerian law firm. This platform showcases the firm's expertise, team, case studies, and awards through a sophisticated black and gold legal-themed interface.

## 🌟 Features

### Frontend (Public)
- **High-End Aesthetics**: Premium design using a custom Black & Gold theme with glassmorphism and smooth animations.
- **Practice Areas**: Detailed overview of specialized legal services.
- **Team Showcase**: Profiling the firm's distinguished legal professionals.
- **Case Studies & Awards**: Highlighting the firm's achievements and landmark litigation.
- **Interactive Contact**: Real-time inquiry submission with Firestore integration.
- **Advanced UI/UX**: Feature-rich components including particle backgrounds, stat counters, and animated text.

### Backend (Admin)
- **Firebase Auth**: Secure login for authorized personnel.
- **Content Management**: Real-time management of team members, cases, and inquiries.
- **Security Hardened**: Role-based access control (RBAC) via Firebase Security Rules and protective HTTP headers.
- **Dashboard**: Overview of site engagement and data control.

## 🛠️ Technology Stack

- **Framework**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Database & Auth**: [Firebase](https://firebase.google.com/) (Firestore, Storage, Authentication)
- **Routing**: [React Router 7](https://reactrouter.com/)

## 🚀 Getting Started

### Prerequisites
- Node.js (Latest LTS recommended)
- Firebase Project

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd regal-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 🛡️ Security Implementation

This site is hardened with professional-grade security:
- **No Hardcoded Secrets**: All configuration is handled via environment variables.
- **Firebase Security Rules**: Granular control over Firestore collections (`users`, `inquiries`, `team`, `cases`).
- **Secure Headers**: Implemented CSP, X-Frame-Options, and more via `firebase.json`.
- **Role-Based Access**: Strict admin-only access to management dashboards.

## 📂 Project Structure

- `/src/pages`: Main page components (Home, Team, Practice Areas, etc.)
- `/src/components`: Reusable UI elements and admin-specific components.
- `/src/hooks`: Custom React hooks for data fetching and auth.
- `/src/firebase.js`: Firebase initialization and service exports.
- `firestore.rules`: Security rules for the database.
- `firebase.json`: Hosting configuration and security headers.
- `.github/workflows/deploy.yml`: Automated CI/CD for both GitHub Pages and Firebase.

## 📄 License

Private - All rights reserved by J-K Gadzama LLP.
