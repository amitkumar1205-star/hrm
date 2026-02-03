# HRFlow - Human Resource Management System

HRFlow is a modern, comprehensive Human Resource Management (HRM) dashboard built with React and Tailwind CSS. It is designed to streamline HR operations including employee management, attendance tracking, payroll processing, and recruitment.

![Project Banner](https://via.placeholder.com/1200x400?text=HRFlow+Dashboard)

## 🚀 Features

- **Role-Based Access Control (RBAC)**: secure access for **Admin**, **HR**, and **Employees** with tailored dashboards.
- **Employee Management**: Complete directory with detailed profiles (Professional, Financial, Education info).
- **Attendance Tracking**: Real-time Check-in/out timer, break management, and attendance history/calendar.
- **Payroll Automation**: Dynamic salary calculation based on attendance, allowances, and deductions. Automated payslip generation.
- **Recruitment Pipeline**: Visual Kanban board for tracking candidates through the hiring process.
- **Leave Management**: Employee leave requests and HR approval workflows.
- **Settings & Configuration**: Manage company details, roles, permissions, and security settings.

## 🛠️ Technology Stack

- **Frontend**: [React.js](https://react.dev/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: React Context API

## 📦 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone (https://github.com/amitkumar1205-star/hrm.git)
    cd hrflow
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

## 🔑 Access Roles (Mock Auth)
The application uses a mock authentication system for demonstration. You can switch between roles in the login screen (if implemented) or modify the default state in `src/context/AuthContext.jsx`.

- **Admin**: Full access to all modules and settings.
- **HR**: Focus on Recruitment, Employees, Payroll, and Leaves.
- **Employee**: Access to personal dashboard, attendance, and payslips.

## 📂 Project Structure

```
src/
├── components/   # Reusable UI components (Layout, Dashboard, etc.)
├── context/      # Global state (Auth, Theme)
├── hooks/        # Custom hooks (useAttendance)
├── pages/        # Main application pages (Routes)
├── utils/        # Helper functions
└── App.jsx       # Main entry point with Routing configuration
```

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
