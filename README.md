# Learning Management System (LMS)

GUVI-HCL Full Stack Java Assignment

## Tech Stack

- **Backend:** Spring Boot 3, Spring Security, JWT, Spring Data JPA
- **Frontend:** React.js, Tailwind CSS, Axios
- **Database:** MySQL
- **Documentation:** Swagger/OpenAPI
- **Testing:** JUnit 5, Mockito

## Project Structure

```
lms-system/
├── backend/
│   └── src/main/java/com/lms/
│       ├── controller/       # REST controllers
│       ├── model/            # JPA entities
│       ├── repository/       # Data access layer
│       ├── service/          # Business logic
│       ├── security/         # JWT filter and util
│       ├── config/           # Security and web config
│       └── dto/              # Request/response objects
├── frontend/
│   └── src/
│       ├── components/       # Reusable UI components
│       ├── pages/            # Page components
│       ├── services/         # API service layer
│       └── assets/           # Static files
└── README.md
```

## Prerequisites

- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.8+

## Steps to Run

### 1. Database Setup

```sql
CREATE DATABASE lms_db;
```

The tables are auto-created by JPA on startup.

### 2. Backend

```bash
cd lms-system/backend
mvn clean install
mvn spring-boot:run
```

Backend runs on: http://localhost:8080

### 3. Frontend

```bash
cd lms-system/frontend
npm install
npm start
```

Frontend runs on: http://localhost:3000

### 4. Swagger UI

Open: http://localhost:8080/swagger-ui.html

## Sample Users

| Email | Password | Role |
|-------|----------|------|
| admin@lms.com | password123 | ADMIN |
| rahul@lms.com | password123 | INSTRUCTOR |
| priya@lms.com | password123 | INSTRUCTOR |
| amit@lms.com | password123 | STUDENT |
| sneha@lms.com | password123 | STUDENT |

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get profile |
| PUT | /api/auth/profile | Update profile |

### Public Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/courses/public | List approved courses |
| GET | /api/courses/public/{id} | Get course details |
| GET | /api/courses/public/{id}/lessons | Get course lessons |

### Admin (ADMIN role required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/users | Get all users |
| DELETE | /api/admin/users/{id} | Delete user |
| PUT | /api/admin/users/{id}/role | Change user role |
| GET | /api/admin/courses | Get all courses |
| GET | /api/admin/courses/pending | Get pending courses |
| PUT | /api/admin/courses/{id}/approve | Approve course |
| PUT | /api/admin/courses/{id}/reject | Reject course |
| DELETE | /api/admin/courses/{id} | Delete course |
| GET | /api/admin/dashboard | Dashboard stats |

### Instructor (INSTRUCTOR role required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/instructor/courses | Create course |
| PUT | /api/instructor/courses/{id} | Update course |
| DELETE | /api/instructor/courses/{id} | Delete course |
| GET | /api/instructor/courses | My courses |
| GET | /api/instructor/courses/{id}/students | Enrolled students |
| POST | /api/instructor/courses/{courseId}/lessons | Add lesson |
| PUT | /api/instructor/lessons/{id} | Update lesson |
| DELETE | /api/instructor/lessons/{id} | Delete lesson |
| GET | /api/instructor/courses/{courseId}/lessons | Get lessons |
| POST | /api/instructor/upload | Upload file |
| POST | /api/instructor/lessons/{id}/media | Upload lesson media |
| GET | /api/instructor/dashboard | Dashboard |

### Student (STUDENT role required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/student/enroll/{courseId} | Enroll in course |
| GET | /api/student/enrollments | My enrollments |
| PUT | /api/student/enrollments/{id}/progress | Update progress |
| GET | /api/student/courses/{id}/lessons | View lessons |
| GET | /api/student/dashboard | Dashboard |

## Modules

1. **Authentication Module** - Register, login, JWT, role-based access
2. **Admin Module** - User management, course approval
3. **Instructor Module** - Course and lesson CRUD, file upload
4. **Student Module** - Browse, enroll, track progress
5. **Lesson Module** - Lesson CRUD with ordering
6. **Enrollment Module** - Enrollment with duplicate prevention
7. **Media Upload Module** - Local file storage (PDF, video, image, audio)
8. **Dashboard Module** - Role-specific dashboards

## File Upload

Files are stored locally in the `uploads/` folder. The storage service is structured so that cloud providers (AWS S3, Firebase, Cloudinary) can be integrated later by modifying `FileStorageService.java`.

## Testing

```bash
cd backend
mvn test
```

Tests include:
- AuthServiceTest - Registration and login tests
- CourseServiceTest - Course CRUD tests
- AuthControllerTest - Controller endpoint tests
