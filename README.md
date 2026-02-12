# Employee Management System

Full-stack **Employee Management System** built using **Angular (frontend)** and **Spring Boot (backend)** with an **H2 in-memory database**.  
The application allows users to perform **CRUD operations** on employee records through a RESTful API and a responsive UI.

---

## Tech Stack

### Frontend
- Angular
- TypeScript
- HTML & CSS

### Backend
- Spring Boot
- Spring Data JPA
- REST APIs

### Database
- H2 In-Memory Database

---

## Features
- Add new employees
- View employee list
- Update employee details
- Delete employees
- RESTful API integration
- Responsive user interface
- In-memory database using H2

---

## Project Structure
```
angular-springboot-employee-management
│
├── employee        # Spring Boot backend
├── employee-ui     # Angular frontend
└── README.md
```

---

## Getting Started

### Prerequisites
Make sure you have installed:
- Node.js
- Angular CLI
- Java (JDK 17 or later)
- Maven

---

## Run the Backend (Spring Boot)

1. Open terminal
2. Navigate to backend folder:
```
cd employee
```
3. Run the application:
```
mvn spring-boot:run
```

Backend will start at:
```
http://localhost:8080
```

### H2 Database Console
Open in browser:
```
http://localhost:8080/h2-console
```

Example settings:
```
JDBC URL: jdbc:h2:mem:testdb
Username: sa
Password: (leave empty)
```

---

## Run the Frontend (Angular)

1. Open a new terminal
2. Navigate to frontend folder:
```
cd employee-ui
```
3. Install dependencies:
```
npm install
```
4. Start Angular app:
```
ng serve
```

Frontend will run at:
```
http://localhost:4200
```

---

## API Endpoints (Example)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | Get all employees |
| GET | `/employees/{id}` | Get employee by ID |
| POST | `/employees` | Create new employee |
| PUT | `/employees/{id}` | Update employee |
| DELETE | `/employees/{id}` | Delete employee |

---

## Future Improvements
- Authentication & authorization
- Persistent database (MySQL/PostgreSQL)
- Pagination and search
- Deployment
