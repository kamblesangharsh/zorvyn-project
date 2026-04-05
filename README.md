# Finance Data Processing and Access Control Backend

A robust Node.js backend system for a finance dashboard with role-based access control, financial record management, and summary analytics.

## Tech Stack
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose**
- **JWT** for Authentication
- **Bcryptjs** for Password Hashing
- **Middleware**: Helmet, CORS, Morgan, Compression

## Features
- **User Management**: Registration, Login, and Admin-only User Controls.
- **Role-Based Access Control (RBAC)**:
  - **Viewer**: Dashboard summary access only.
  - **Analyst**: Dashboard + Record viewing access.
  - **Admin**: Full access (CRUD on Users and Records).
- **Financial Records**: CRUD operations with pagination, search, and filtering.
- **Dashboard Analytics**:
  - Total Income, Expenses, and Net Balance.
  - Category-wise totals.
  - Monthly trends (Income vs Expenses).
  - Recent transactions.
- **Soft Delete**: Records are not permanently deleted unless specified.

## Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

## Setup Instructions
1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd zorvyn-project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   

4. **Seed Database (Optional)**:
   ```bash
   npm run seed
   ```
   *Seeds default users (admin@example.com, analyst@example.com, viewer@example.com) with password 'password123'.*

5. **Start Server**:
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth & Users
- `POST /api/users/register`: Register a new user.
- `POST /api/users/login`: Login and get JWT token.
- `GET /api/users`: Get all users (Admin only).
- `PATCH /api/users/:id/role`: Update user role (Admin only).
- `PATCH /api/users/:id/status`: Activate/Deactivate user (Admin only).

### Financial Records
- `GET /api/records`: Get all records (Analyst/Admin). Supports `type`, `category`, `startDate`, `endDate`, `search`, `page`, `limit`.
- `POST /api/records`: Create a record (Admin only).
- `GET /api/records/:id`: Get a single record.
- `PATCH /api/records/:id`: Update a record (Admin only).
- `DELETE /api/records/:id`: Delete a record (Admin only).

### Dashboard Summary
- `GET /api/dashboard/summary`: Get total income, expenses, and balance.
- `GET /api/dashboard/category`: Get category-wise totals.
- `GET /api/dashboard/trends`: Get monthly income/expense trends.
- `GET /api/dashboard/recent`: Get last 5 transactions.

## Postman Collection
A Postman collection is included in the project root: `Finance_Dashboard_API.postman_collection.json`.
