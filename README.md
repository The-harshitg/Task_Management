# Backend Developer Intern Assignment

A scalable REST API with Authentication & Role-Based Access Control, featuring a React.js frontend for testing and interaction.

##  Features

### Backend (Primary Focus)
- ✅ User registration & login APIs with password hashing (bcrypt) and JWT authentication
- ✅ Role-based access control (user vs admin)
- ✅ CRUD APIs for tasks entity
- ✅ API versioning (v1)
- ✅ Comprehensive error handling and validation
- ✅ Swagger API documentation
- ✅ MySQL database with proper schema design
- ✅ Security middleware (Helmet, CORS, Rate Limiting)
- ✅ Input sanitization & validation

### Frontend (Supportive)
- ✅ React.js UI with modern design
- ✅ User registration & login
- ✅ Protected dashboard (JWT required)
- ✅ Full CRUD operations on tasks
- ✅ Error/success message handling
- ✅ Responsive design

##  Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

##  Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd assignm
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE assignment_db;
```

2. Run the initialization script:
```bash
mysql -u root -p assignment_db < config/db-init.sql
```

Or manually execute the SQL commands in `config/db-init.sql`

### 4. Environment Configuration

Create a `.env` file in the `backend` directory:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=assignment_db
DB_PORT=3306

JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d

CORS_ORIGIN=http://localhost:3001
```

### 5. Start Backend Server

```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:3000`
- API Documentation: `http://localhost:3000/api-docs`
- Health Check: `http://localhost:3000/health`

### 6. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3001`

##  API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/profile` - Get current user profile (Protected)

### Tasks (All Protected)

- `GET /api/v1/tasks` - Get all tasks (users see own, admins see all)
- `GET /api/v1/tasks/:id` - Get task by ID
- `POST /api/v1/tasks` - Create new task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

### Example API Request

```bash
# Register
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test123"
  }'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123"
  }'

# Get Tasks (with token)
curl -X GET http://localhost:3000/api/v1/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

##  Security Features

1. **Password Hashing**: Using bcryptjs with salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Role-Based Access**: User and Admin roles with different permissions
4. **Input Validation**: Express-validator for request validation
5. **Rate Limiting**: Protection against brute force attacks
6. **Helmet**: Security headers middleware
7. **CORS**: Configurable cross-origin resource sharing
8. **SQL Injection Protection**: Using parameterized queries

##  Project Structure

```
assignm/
├── backend/
│   ├── config/
│   │   ├── database.js          # MySQL connection pool
│   │   ├── db-init.sql          # Database schema
│   │   └── swagger.js           # Swagger configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── taskController.js    # Task CRUD logic
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   ├── errorHandler.js      # Global error handler
│   │   └── validator.js         # Input validation middleware
│   ├── routes/
│   │   └── v1/
│   │       ├── authRoutes.js    # Auth routes
│   │       ├── taskRoutes.js    # Task routes
│   │       └── index.js         # Route aggregator
│   ├── server.js                # Express server setup
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── context/             # React context (Auth)
│   │   ├── pages/               # Page components
│   │   ├── services/            # API service layer
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

## Database Schema

### Users Table
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `username` (VARCHAR(50), UNIQUE)
- `email` (VARCHAR(100), UNIQUE)
- `password` (VARCHAR(255), HASHED)
- `role` (ENUM: 'user', 'admin')
- `created_at`, `updated_at` (TIMESTAMP)

### Tasks Table
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `user_id` (INT, FOREIGN KEY → users.id)
- `title` (VARCHAR(255))
- `description` (TEXT)
- `status` (ENUM: 'pending', 'in_progress', 'completed')
- `priority` (ENUM: 'low', 'medium', 'high')
- `created_at`, `updated_at` (TIMESTAMP)

##  Scalability & Deployment Readiness

### Current Architecture
- **Modular Structure**: Separated controllers, routes, and middleware for easy maintenance
- **API Versioning**: `/api/v1/` allows for future API versions without breaking changes
- **Connection Pooling**: MySQL connection pool for efficient database connections
- **Error Handling**: Centralized error handling middleware
- **Validation Layer**: Reusable validation middleware

### Scalability Recommendations

#### 1. **Microservices Architecture**
   - Split authentication service from task management service
   - Use API Gateway for routing and load balancing
   - Implement service discovery (Consul, Eureka)

#### 2. **Caching Strategy**
   - **Redis** for session storage and JWT token blacklisting
   - **Cache frequently accessed data** (user profiles, task lists)
   - **CDN** for static assets

#### 3. **Load Balancing**
   - Use **Nginx** or **HAProxy** as reverse proxy
   - Multiple backend instances behind load balancer
   - Session affinity for stateful operations

#### 4. **Database Optimization**
   - **Read Replicas** for read-heavy operations
   - **Database Sharding** by user_id for horizontal scaling
   - **Connection Pooling** (already implemented)
   - **Indexes** on frequently queried columns (already implemented)

#### 5. **Message Queue**
   - **RabbitMQ** or **Apache Kafka** for async task processing
   - Background job processing (email notifications, analytics)

#### 6. **Monitoring & Logging**
   - **Winston** or **Morgan** for structured logging
   - **Prometheus** + **Grafana** for metrics
   - **ELK Stack** (Elasticsearch, Logstash, Kibana) for log aggregation

#### 7. **Containerization**
   - **Docker** containers for consistent deployments
   - **Docker Compose** for local development
   - **Kubernetes** for orchestration in production

#### 8. **Security Enhancements**
   - **HTTPS/TLS** for all communications
   - **JWT Refresh Tokens** for better security
   - **Rate Limiting** per user/IP (already implemented)
   - **Input Sanitization** (already implemented)
   - **SQL Injection Protection** (already implemented via parameterized queries)

#### 9. **API Optimization**
   - **Pagination** for large datasets
   - **Field Selection** (GraphQL or query parameters)
   - **Compression** (gzip/brotli)
   - **Response Caching** headers

#### 10. **Testing**
   - **Unit Tests** (Jest)
   - **Integration Tests** (Supertest)
   - **E2E Tests** (Cypress/Playwright)
   - **Load Testing** (Artillery, k6)

### Deployment Checklist
- [ ] Set up production database (managed MySQL/RDS)
- [ ] Configure environment variables securely
- [ ] Set up CI/CD pipeline (GitHub Actions, GitLab CI)
- [ ] Implement health checks and monitoring
- [ ] Set up backup strategy
- [ ] Configure SSL certificates
- [ ] Set up logging and error tracking (Sentry)
- [ ] Performance testing and optimization

## 🧪 Testing the Application

1. **Register a new user** via the frontend or API
2. **Login** to receive JWT token
3. **Create tasks** through the dashboard
4. **Update and delete** tasks as needed
5. **View API documentation** at `http://localhost:3000/api-docs`

## 📝 Notes

- Default admin user can be created manually in the database
- JWT tokens expire after 7 days (configurable via `JWT_EXPIRE`)
- Users can only see/modify their own tasks (unless admin)
- All API endpoints require authentication except `/auth/register` and `/auth/login`

## 🤝 Contributing

This is an assignment project. For production use, consider:
- Adding comprehensive test coverage
- Implementing refresh token mechanism
- Adding request logging and monitoring
- Setting up CI/CD pipeline
- Implementing pagination for large datasets

## 📄 License

This project is created for assignment purposes.

---

