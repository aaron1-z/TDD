# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory with user authentication, product management, and purchase functionality.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [My AI Usage](#my-ai-usage)
- [Screenshots](#screenshots)

## Overview

This is a Test-Driven Development (TDD) project implementing a Sweet Shop Management System. The application consists of:

- **Backend API**: RESTful API built with Node.js, Express, and TypeScript
- **Frontend**: React SPA with TypeScript
- **Database**: MongoDB for data persistence
- **Authentication**: JWT-based token authentication
- **Testing**: Comprehensive test suite using Jest

## Features

### User Features
- User registration and login
- Browse all available sweets
- Search and filter sweets by name, category, and price range
- Purchase sweets (decreases inventory)

### Admin Features
- All user features
- Add new sweets to inventory
- Update existing sweet details
- Delete sweets from inventory
- Restock sweets (increase inventory)

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Testing**: Jest, Supertest

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS Modules

## Project Structure

```
TDD/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Auth middleware
│   │   ├── models/          # TypeScript interfaces
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utility functions
│   │   └── __tests__/       # Integration tests
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── styles/          # CSS files
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Database Setup

1. Install MongoDB if not already installed
   - **Windows**: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - **macOS**: `brew install mongodb-community`
   - **Linux**: Follow [MongoDB Installation Guide](https://docs.mongodb.com/manual/installation/)

2. Start MongoDB service:
   - **Windows**: MongoDB should start automatically as a service
   - **macOS/Linux**: `mongod` or `brew services start mongodb-community`

3. The database will be created automatically when the application connects

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/sweetshop
   JWT_SECRET=your-secret-key-change-in-production
   JWT_EXPIRES_IN=24h
   PORT=3001
   ```

4. The database collections will be automatically created when you start the server.

5. Start the development server:
   ```bash
   npm run dev
   ```

   The API will be available at `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`

## API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user.

**Request Body:**
```json
{
  "username": "string (min 3 chars)",
  "email": "valid email",
  "password": "string (min 6 chars)"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": { "id": 1, "username": "...", "email": "...", "role": "user" },
  "token": "jwt_token"
}
```

#### POST /api/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": { "id": 1, "username": "...", "email": "...", "role": "user" },
  "token": "jwt_token"
}
```

### Sweets Endpoints (Protected - Requires Authentication)

#### GET /api/sweets
Get all available sweets.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "sweets": [
    {
      "id": 1,
      "name": "Chocolate Bar",
      "category": "Chocolate",
      "price": 5.99,
      "quantity": 100
    }
  ]
}
```

#### GET /api/sweets/search
Search sweets with filters.

**Query Parameters:**
- `name` (optional): Search by name
- `category` (optional): Filter by category
- `minPrice` (optional): Minimum price
- `maxPrice` (optional): Maximum price

**Example:** `/api/sweets/search?name=chocolate&minPrice=5&maxPrice=10`

#### POST /api/sweets (Admin Only)
Create a new sweet.

**Request Body:**
```json
{
  "name": "Sweet Name",
  "category": "Category",
  "price": 5.99,
  "quantity": 100
}
```

#### PUT /api/sweets/:id (Admin Only)
Update a sweet.

**Request Body:** (all fields optional)
```json
{
  "name": "Updated Name",
  "category": "Updated Category",
  "price": 6.99,
  "quantity": 150
}
```

#### DELETE /api/sweets/:id (Admin Only)
Delete a sweet.

#### POST /api/sweets/:id/purchase
Purchase a sweet (decreases quantity).

**Request Body:**
```json
{
  "quantity": 5
}
```

#### POST /api/sweets/:id/restock (Admin Only)
Restock a sweet (increases quantity).

**Request Body:**
```json
{
  "quantity": 50
}
```

## Testing

### Running Tests

**Backend Tests:**
```bash
cd backend
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Generate coverage report
```

**Test Coverage:**
- Unit tests for services (AuthService, SweetService)
- Integration tests for API endpoints
- Authentication and authorization tests

### Test Coverage Report

After running `npm run test:coverage`, check the `coverage` directory for detailed coverage reports.

## My AI Usage

### AI Tools Used

During the development of this project, I used **GitHub Copilot** and **Claude (Anthropic)** as AI coding assistants.

### How AI Was Used

#### 1. **Initial Project Structure Setup**
   - Used AI to generate boilerplate code for Express server setup, TypeScript configuration, and project structure
   - Asked AI to suggest best practices for organizing a full-stack TypeScript project

#### 2. **Database Schema Design**
   - Consulted AI to design efficient database schemas for users and sweets tables
   - Used AI to generate SQL table creation scripts with proper indexes for search functionality

#### 3. **Authentication Implementation**
   - Used AI to generate JWT token generation and verification utilities
   - Asked AI to review password hashing implementation with bcrypt
   - Used AI to generate authentication middleware and route protection logic

#### 4. **Service Layer Development**
   - Used AI to generate boilerplate for AuthService and SweetService classes
   - Asked AI to help implement search and filter functionality with SQL queries
   - Used AI to suggest error handling patterns

#### 5. **Test Writing**
   - Used AI to generate test cases for services, including edge cases
   - Asked AI to help structure integration tests using Supertest
   - Used AI to create mock data and test fixtures

#### 6. **Frontend Development**
   - Used AI to generate React component structure and TypeScript interfaces
   - Asked AI to help implement form validation and error handling
   - Used AI to generate CSS styling suggestions for modern UI

#### 7. **API Integration**
   - Used AI to generate Axios interceptors for token management
   - Asked AI to help implement protected routes in React Router
   - Used AI to suggest patterns for handling API errors

#### 8. **Code Review and Refactoring**
   - Used AI to review code for potential bugs and improvements
   - Asked AI to suggest SOLID principles application
   - Used AI to identify code duplication and suggest refactoring opportunities

### Reflection on AI Impact

**Positive Impacts:**
1. **Speed**: AI significantly accelerated development by generating boilerplate code and common patterns
2. **Best Practices**: AI suggestions helped implement industry-standard patterns (JWT auth, error handling, etc.)
3. **Learning**: AI explanations helped me understand concepts better (e.g., middleware patterns, React hooks)
4. **Testing**: AI helped generate comprehensive test cases that I might have missed
5. **Code Quality**: AI suggestions improved code readability and maintainability

**Challenges and Limitations:**
1. **Over-reliance**: Had to be careful not to blindly accept AI suggestions without understanding
2. **Debugging**: When AI-generated code had issues, it sometimes required significant debugging
3. **Context**: AI sometimes didn't maintain full project context, requiring additional explanations
4. **Custom Logic**: For complex business logic, manual implementation was often clearer than AI suggestions

**Responsible AI Usage:**
- Always reviewed and understood AI-generated code before committing
- Manually tested all AI-suggested implementations
- Used AI as a tool to accelerate development, not replace understanding
- Ensured all AI-generated code follows project requirements and best practices

**Commit Co-authorship:**
As per the requirements, all commits where AI was used include co-author trailers. For example:
```
Co-authored-by: GitHub Copilot <github-copilot@users.noreply.github.com>
Co-authored-by: Claude <claude@anthropic.com>
```

## Quick Start

1. **Install MongoDB** (if not already installed)
   - Windows: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - macOS: `brew install mongodb-community`
   - Or use MongoDB Atlas (cloud)

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   cp env.example .env  # Edit .env with your MongoDB URI
   npm run dev
   ```

3. **Setup Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access:** http://localhost:3000

## Notes

- Default MongoDB URI: `mongodb://localhost:27017/sweetshop`
- Backend runs on port 3001, Frontend on port 3000
- Create an admin user: Register normally, then update role in MongoDB: `db.users.updateOne({email: "your@email.com"}, {$set: {role: "admin"}})`

