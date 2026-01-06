# FlowAI Journal

A modern, intelligent journaling platform powered by AI. FlowAI Journal helps you capture, organize, and reflect on your daily thoughts and experiences with intelligent insights and analytics.

## Project Overview

FlowAI Journal is a full-stack web application designed to provide users with an intuitive journaling experience enhanced by artificial intelligence. Whether you're tracking personal growth, managing mental health, or simply documenting your daily life, FlowAI Journal offers a seamless and insightful journaling experience.

### Key Features

- **Intelligent Entry Analysis**: AI-powered sentiment analysis and topic extraction
- **Smart Organization**: Automatic categorization and tagging of journal entries
- **Rich Text Editing**: Full-featured editor with formatting options
- **Search & Discovery**: Powerful search and filtering capabilities
- **Analytics Dashboard**: Visual insights into your journaling patterns
- **Privacy First**: End-to-end encryption and secure data storage
- **Cross-Platform**: Responsive design for desktop and mobile devices

## Tech Stack

### Frontend

- **Framework**: React 18+
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS / Styled Components
- **UI Components**: Material-UI (MUI) or custom components
- **HTTP Client**: Axios
- **Rich Text Editor**: Slate.js or Draft.js
- **Data Visualization**: Recharts or Chart.js
- **Testing**: Jest, React Testing Library
- **Build Tool**: Vite or Create React App

### Backend

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **API Standard**: RESTful with optional GraphQL
- **Authentication**: JWT (JSON Web Tokens)
- **Database ORM**: Sequelize or TypeORM
- **Validation**: Joi or Zod
- **Testing**: Jest, Supertest
- **Code Quality**: ESLint, Prettier

### Database

- **Primary DB**: PostgreSQL 14+
- **Caching**: Redis (optional, for sessions/caching)
- **Search**: Elasticsearch (optional, for advanced search)

### DevOps & Deployment

- **Containerization**: Docker
- **Orchestration**: Docker Compose (development), Kubernetes (production)
- **CI/CD**: GitHub Actions
- **Hosting**: AWS, Heroku, or similar
- **Environment Management**: dotenv

## Installation Guide

### Prerequisites

Before installing FlowAI Journal, ensure you have the following installed:

- Node.js v18.0.0 or higher
- npm v8.0.0 or higher (or yarn/pnpm)
- PostgreSQL 14.0 or higher
- Git 2.30 or higher
- Docker (optional, for containerized setup)

### Local Development Setup

#### 1. Clone the Repository

```bash
git clone https://github.com/brayanizzy/flowai-journal.git
cd flowai-journal
```

#### 2. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies (in a new terminal)
cd ../frontend
npm install
```

#### 3. Environment Setup

Create `.env` files in both backend and frontend directories:

**Backend `.env` file:**

```env
# Server Configuration
NODE_ENV=development
PORT=3001

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=flowai_journal
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRY=7d

# API Configuration
API_RATE_LIMIT=100
API_RATE_WINDOW=15m

# AI/ML Services (if applicable)
OPENAI_API_KEY=your_api_key_here

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password

# Logging
LOG_LEVEL=debug
```

**Frontend `.env` file:**

```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=FlowAI Journal
VITE_ENVIRONMENT=development
```

#### 4. Database Setup

```bash
# Navigate to backend directory
cd backend

# Create database
creatdb flowai_journal

# Run migrations
npm run migrate

# Seed initial data (optional)
npm run seed
```

#### 5. Start Development Servers

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

The application should now be running at:
- Frontend: `http://localhost:5173` (Vite) or `http://localhost:3000` (CRA)
- Backend: `http://localhost:3001`

#### Docker Setup (Alternative)

```bash
# Build and start containers
docker-compose up --build

# Run migrations
docker-compose exec backend npm run migrate

# Stop containers
docker-compose down
```

## API Documentation

### Base URL

```
http://localhost:3001/api
```

### Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### Core Endpoints

#### Users

- `POST /auth/register` - Register a new user
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh JWT token
- `GET /users/profile` - Get user profile (protected)
- `PUT /users/profile` - Update user profile (protected)
- `DELETE /users/account` - Delete user account (protected)

#### Journal Entries

- `POST /entries` - Create a new journal entry (protected)
- `GET /entries` - Get all entries for user with pagination (protected)
- `GET /entries/:id` - Get a specific entry (protected)
- `PUT /entries/:id` - Update an entry (protected)
- `DELETE /entries/:id` - Delete an entry (protected)
- `GET /entries/search` - Search entries (protected)

#### Categories & Tags

- `GET /categories` - Get all categories (protected)
- `POST /categories` - Create a new category (protected)
- `PUT /categories/:id` - Update a category (protected)
- `DELETE /categories/:id` - Delete a category (protected)
- `GET /tags` - Get all tags (protected)
- `POST /tags` - Create a new tag (protected)

#### Analytics

- `GET /analytics/overview` - Get analytics overview (protected)
- `GET /analytics/sentiment` - Get sentiment analysis (protected)
- `GET /analytics/trends` - Get entry trends (protected)
- `GET /analytics/stats` - Get writing statistics (protected)

### Example Requests

#### Register User

```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### Create Journal Entry

```bash
curl -X POST http://localhost:3001/api/entries \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "My First Entry",
    "content": "Today was a great day...",
    "categoryId": 1,
    "tags": ["reflection", "gratitude"],
    "mood": "happy"
  }'
```

#### Get User Entries

```bash
curl -X GET "http://localhost:3001/api/entries?page=1&limit=10" \
  -H "Authorization: Bearer <token>"
```

### Response Format

All responses follow a standard format:

**Success Response (2xx):**

```json
{
  "success": true,
  "data": { /* ... */ },
  "message": "Operation successful"
}
```

**Error Response (4xx, 5xx):**

```json
{
  "success": false,
  "error": "Error code",
  "message": "Human-readable error message",
  "details": { /* ... */ }
}
```

### Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request parameters
- `401 Unauthorized` - Authentication required or failed
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `409 Conflict` - Conflict with existing resource
- `422 Unprocessable Entity` - Validation failed
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

## Database Schema

### Users Table

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  profile_picture_url TEXT,
  bio TEXT,
  timezone VARCHAR(50) DEFAULT 'UTC',
  theme VARCHAR(20) DEFAULT 'light',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL
);

CREATE INDEX idx_users_email ON users(email);
```

### Journal Entries Table

```sql
CREATE TABLE journal_entries (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category_id INTEGER,
  mood VARCHAR(50),
  is_private BOOLEAN DEFAULT false,
  word_count INTEGER,
  reading_time_minutes INTEGER,
  ai_summary TEXT,
  sentiment_score DECIMAL(3, 2),
  sentiment_label VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

CREATE INDEX idx_entries_user_id ON journal_entries(user_id);
CREATE INDEX idx_entries_created_at ON journal_entries(created_at);
CREATE INDEX idx_entries_category_id ON journal_entries(category_id);
```

### Categories Table

```sql
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  color VARCHAR(7),
  icon VARCHAR(100),
  display_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE (user_id, name)
);

CREATE INDEX idx_categories_user_id ON categories(user_id);
```

### Tags Table

```sql
CREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE (user_id, name)
);

CREATE INDEX idx_tags_user_id ON tags(user_id);
```

### Entry Tags Junction Table

```sql
CREATE TABLE entry_tags (
  entry_id INTEGER NOT NULL,
  tag_id INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (entry_id, tag_id),
  FOREIGN KEY (entry_id) REFERENCES journal_entries(id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

CREATE INDEX idx_entry_tags_tag_id ON entry_tags(tag_id);
```

### Analytics Table

```sql
CREATE TABLE analytics (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  entry_count INTEGER DEFAULT 0,
  total_words INTEGER DEFAULT 0,
  average_sentiment DECIMAL(3, 2),
  most_used_category_id INTEGER,
  most_used_tag_id INTEGER,
  streak_days INTEGER DEFAULT 0,
  last_entry_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_analytics_user_id ON analytics(user_id);
```

### Entity Relationship Diagram

```
users (1) ----< (many) journal_entries
users (1) ----< (many) categories
users (1) ----< (many) tags
users (1) ----< (many) analytics

jounral_entries (1) ----< (many) entry_tags
categories (1) ----< (many) journal_entries
tags (1) ----< (many) entry_tags
```

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

For detailed guidelines, see [DEVELOPMENT.md](DEVELOPMENT.md).

## Support

For support, email support@flowaijournal.com or open an issue in the GitHub repository.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Thanks to all contributors and supporters
- Inspired by modern journaling and self-reflection practices
- Built with ❤️ for thoughtful people

---

**Last Updated**: 2026-01-06
