# Development Guidelines

This document outlines the development standards, best practices, and guidelines for contributing to the FlowAI Journal project.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [Code Style and Standards](#code-style-and-standards)
4. [Git Workflow](#git-workflow)
5. [Testing](#testing)
6. [Performance Optimization](#performance-optimization)
7. [Security Best Practices](#security-best-practices)
8. [Database Migrations](#database-migrations)
9. [API Design](#api-design)
10. [Common Tasks](#common-tasks)

## Getting Started

### Development Environment

Refer to the [README.md](README.md) for detailed installation instructions.

### Quick Setup Checklist

- [ ] Clone the repository
- [ ] Install Node.js v18+
- [ ] Install PostgreSQL 14+
- [ ] Copy `.env.example` to `.env` and configure
- [ ] Install dependencies: `npm install`
- [ ] Run migrations: `npm run migrate`
- [ ] Start dev server: `npm run dev`
- [ ] Verify tests pass: `npm test`

## Project Structure

```
flowai-journal/
├── backend/
│   ├── src/
│   │   ├── config/           # Configuration files
│   │   ├── controllers/       # Request handlers
│   │   ├── middleware/        # Express middleware
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   ├── utils/             # Utility functions
│   │   ├── validators/        # Input validation
│   │   └── index.js           # Server entry point
│   ├── migrations/            # Database migrations
│   ├── seeders/               # Database seeders
│   ├── tests/                 # Test files
│   ├── .env.example           # Environment template
│   ├── package.json           # Dependencies
│   └── README.md              # Backend documentation
│
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # React context
│   │   ├── store/             # Redux store
│   │   ├── services/          # API services
│   │   ├── styles/            # Global styles
│   │   ├── utils/             # Utility functions
│   │   ├── App.jsx            # Main App component
│   │   └── main.jsx           # React entry point
│   ├── public/                # Static assets
│   ├── tests/                 # Test files
│   ├── .env.example           # Environment template
│   ├── package.json           # Dependencies
│   └── vite.config.js         # Vite configuration
│
├── docker-compose.yml         # Docker compose configuration
├── .github/
│   └── workflows/             # GitHub Actions CI/CD
├── README.md                  # Project README
├── LICENSE                    # MIT License
├── CHANGELOG.md               # Version history
└── DEVELOPMENT.md             # This file
```

## Code Style and Standards

### JavaScript/TypeScript

#### Naming Conventions

```javascript
// Files
// - Components: PascalCase (MyComponent.jsx)
// - Utils/Services: camelCase (userService.js)
// - Constants: SCREAMING_SNAKE_CASE (API_BASE_URL)

// Variables & Functions
const userEmail = "user@example.com";     // camelCase
function getUserById(id) { }                // camelCase
const API_KEY = process.env.API_KEY;       // SCREAMING_SNAKE_CASE

// Classes
class UserService { }                       // PascalCase

// React Components
function MyComponent() { }                  // PascalCase
const MyComponent = () => { };              // Arrow function
```

#### Code Formatting

- **Indentation**: 2 spaces
- **Line Length**: Maximum 100 characters
- **Quotes**: Double quotes for strings
- **Semicolons**: Always use
- **Trailing Commas**: Use in multiline objects/arrays

```javascript
// Good
const config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3,
};

// Bad
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000,
  retries: 3
};
```

#### ESLint Configuration

Ensure your IDE is configured to use the project's ESLint configuration:

```bash
npm run lint              # Run linter
npm run lint:fix          # Fix linting issues
```

#### Prettier Configuration

The project uses Prettier for code formatting:

```bash
npm run format            # Format all files
npm run format:check      # Check formatting without changes
```

### Comments and Documentation

```javascript
/**
 * Calculates the total word count for user entries
 * @param {number} userId - The user ID
 * @returns {Promise<number>} Total word count
 * @throws {Error} If user not found
 */
async function calculateTotalWords(userId) {
  // Fetch user entries from database
  const entries = await JournalEntry.find({ userId });
  
  // Calculate word count
  return entries.reduce((total, entry) => {
    return total + (entry.wordCount || 0);
  }, 0);
}
```

### React Best Practices

```javascript
// 1. Use functional components with hooks
function MyComponent() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // Effect logic
  }, []);
  
  return <div>{/* JSX */}</div>;
}

// 2. Use custom hooks for reusable logic
function useUserData(userId) {
  const [user, setUser] = useState(null);
  // Hook logic
  return user;
}

// 3. Separate concerns with custom hooks
function useFormValidation(initialValues) {
  // Validation logic
}

// 4. Use prop destructuring
function UserCard({ user, onDelete, isLoading }) {
  // Component logic
}

// 5. Memoize expensive components
const ExpensiveComponent = React.memo(function ExpensiveComponent(props) {
  // Component logic
});
```

## Git Workflow

### Branch Naming

Use descriptive branch names following this pattern:

```
{type}/{description}

Types:
- feature/  : New feature (feature/user-authentication)
- bugfix/   : Bug fix (bugfix/email-validation)
- hotfix/   : Critical bug fix (hotfix/security-issue)
- docs/     : Documentation (docs/api-endpoints)
- refactor/ : Code refactoring (refactor/service-layer)
- test/     : Adding tests (test/user-service)
- perf/     : Performance improvements (perf/query-optimization)
```

### Commit Messages

Follow the Conventional Commits specification:

```
<type>(<scope>): <subject>

<body>

<footer>

Types:
- feat:     New feature
- fix:      Bug fix
- docs:     Documentation
- style:    Code style changes
- refactor: Code refactoring
- perf:     Performance improvements
- test:     Adding/updating tests
- chore:    Maintenance tasks

Examples:
feat(auth): Add JWT token refresh endpoint
fix(validation): Handle null values in email validator
docs(readme): Update installation instructions
refactor(service): Simplify user service logic
```

### Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make Changes**
   - Write code
   - Run tests
   - Update documentation
   - Commit frequently with descriptive messages

3. **Keep Branch Updated**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

4. **Push and Create PR**
   ```bash
   git push origin feature/my-feature
   ```
   - Create PR with detailed description
   - Reference related issues
   - Request reviewers

5. **Code Review**
   - Address feedback
   - Update PR with changes
   - Request re-review when ready

6. **Merge**
   - Use "Squash and merge" for feature branches
   - Delete branch after merging

### Rebasing vs Merging

For this project:
- **Feature branches**: Use squash and merge for clean history
- **Release branches**: Use regular merge to preserve history
- **Hotfixes**: Use regular merge

## Testing

### Testing Strategy

- **Unit Tests**: Test individual functions/components
- **Integration Tests**: Test service interactions
- **E2E Tests**: Test complete user workflows
- **Coverage Target**: Minimum 80% code coverage

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- UserService.test.js

# Watch mode
npm test -- --watch
```

### Writing Unit Tests

```javascript
// Backend (Jest + Supertest)
describe("UserService", () => {
  describe("getUserById", () => {
    it("should return user when found", async () => {
      const userId = 1;
      const user = await UserService.getUserById(userId);
      
      expect(user).toBeDefined();
      expect(user.id).toBe(userId);
    });
    
    it("should throw error when user not found", async () => {
      const userId = 99999;
      
      await expect(UserService.getUserById(userId))
        .rejects
        .toThrow("User not found");
    });
  });
});

// Frontend (Jest + React Testing Library)
test("UserCard displays user information", () => {
  const user = { id: 1, name: "John", email: "john@example.com" };
  
  render(<UserCard user={user} />);
  
  expect(screen.getByText("John")).toBeInTheDocument();
  expect(screen.getByText("john@example.com")).toBeInTheDocument();
});
```

### Test File Location

- Place test files alongside source files
- Use `.test.js` or `.spec.js` extension
- Example: `src/services/UserService.js` → `src/services/UserService.test.js`

## Performance Optimization

### Backend Performance

```javascript
// 1. Use database indexing
// Indexes on frequently queried columns (handled in migrations)

// 2. Implement pagination
app.get("/entries", async (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  const offset = (page - 1) * limit;
  
  const entries = await JournalEntry.findAll({
    offset,
    limit,
  });
  
  res.json({ data: entries, page, limit });
});

// 3. Use select() to limit fields
const users = await User.find().select("id email firstName");

// 4. Implement caching
const cache = require("node-cache");
const myCache = new cache({ stdTTL: 600 });

app.get("/categories", (req, res) => {
  const cached = myCache.get("categories");
  if (cached) return res.json(cached);
  
  // Fetch from DB and cache
});

// 5. Use connection pooling (configured in DB setup)
```

### Frontend Performance

```javascript
// 1. Lazy load components
const Dashboard = lazy(() => import("./pages/Dashboard"));

// 2. Memoize components and callbacks
const MemoComponent = React.memo(MyComponent);
const memoCallback = useCallback(() => { }, [dependency]);

// 3. Use React.lazy and Suspense
<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>

// 4. Optimize re-renders
const ExpensiveList = React.memo(({ items }) => {
  return items.map(item => <Item key={item.id} {...item} />);
});

// 5. Bundle size optimization
// - Use dynamic imports
// - Tree-shake unused code
// - Analyze bundle: npm run analyze
```

## Security Best Practices

### Authentication & Authorization

```javascript
// 1. Use HTTPS in production
// 2. Implement JWT with short expiry
const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "1h" });

// 3. Hash passwords with bcrypt
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

// 4. Implement rate limiting
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// 5. Validate and sanitize inputs
const { body, validationResult } = require("express-validator");
app.post("/entries",
  body("title").trim().isLength({ min: 1, max: 255 }),
  body("content").trim().isLength({ min: 1 }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }
    // Process request
  }
);
```

### Data Protection

```javascript
// 1. Never log sensitive data
// BAD: console.log(user); // May contain password
// GOOD:
logger.info("User created", { userId: user.id, email: user.email });

// 2. Use environment variables for secrets
const DB_PASSWORD = process.env.DB_PASSWORD; // Never hardcode

// 3. Implement CORS properly
const cors = require("cors");
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

// 4. Set security headers
const helmet = require("helmet");
app.use(helmet());

// 5. Validate file uploads
const multer = require("multer");
const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type"));
    }
  },
});
```

## Database Migrations

### Creating Migrations

```bash
# Using Sequelize CLI
sequelize migration:generate --name add-user-preferences
```

### Migration Template

```javascript
// migrations/YYYYMMDDHHMMSS-add-user-preferences.js
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("users", "preferences", {
      type: Sequelize.JSON,
      defaultValue: {},
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn("users", "preferences");
  },
};
```

### Running Migrations

```bash
# Run all pending migrations
npm run migrate

# Undo last migration
npm run migrate:undo

# Undo all migrations
npm run migrate:undo:all
```

## API Design

### RESTful Principles

```javascript
// Use proper HTTP methods
GET    /api/entries           // List entries
POST   /api/entries           // Create entry
GET    /api/entries/:id       // Get entry
PUT    /api/entries/:id       // Update entry
DELETE /api/entries/:id       // Delete entry

// Use query parameters for filtering
GET /api/entries?category=work&mood=happy&page=1&limit=10

// Use proper status codes
200 OK
201 Created
204 No Content
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
409 Conflict
422 Unprocessable Entity
500 Internal Server Error
```

### Request/Response Format

```javascript
// Always return consistent JSON structure
response = {
  success: boolean,
  data: object|array|null,
  message: string,
  error: string|null,
  timestamp: ISO8601 timestamp,
  pagination: {
    page: number,
    limit: number,
    total: number,
    pages: number,
  },
};
```

## Common Tasks

### Adding a New Feature

1. Create feature branch
2. Create models/migrations if needed
3. Implement service logic
4. Create controllers/routes
5. Add comprehensive tests
6. Update documentation
7. Create pull request

### Debugging

```bash
# Enable debug logging
DEBUG=app:* npm run dev

# Use Node inspector
node --inspect-brk server.js
# Open chrome://inspect in Chrome DevTools

# Debug in VS Code
# Add to .vscode/launch.json and press F5
```

### Environment Variables

Always create `.env.example` with template:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=flowai_journal_dev
DB_USER=postgres
DB_PASSWORD=password

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRY=7d

# API
API_PORT=3001
API_RATE_LIMIT=100

# Environment
NODE_ENV=development
LOG_LEVEL=debug
```

## Getting Help

- Check existing issues on GitHub
- Read the main README.md
- Review test files for examples
- Ask in discussions/PR reviews

## Summary

Follow these guidelines to maintain code quality, consistency, and collaboration within the FlowAI Journal project. When in doubt, refer to existing code or ask for guidance in pull request reviews.

---

**Last Updated**: 2026-01-06
