# Inventory Management System

A full-stack Inventory Management System built with **Spring Boot 3 (Java 21)**, **React 18**, and **MySQL 8**, secured with **JWT authentication** and **role-based access control** (Admin / Manager / Employee).

## Tech Stack
- **Frontend:** React, Bootstrap 5, Axios, React Router
- **Backend:** Spring Boot, Spring Security, Spring Data JPA, Hibernate, JWT
- **Database:** MySQL
- **Tools:** Maven, Docker, Swagger

## Project Structure
```
inventory-management-system/
├── backend/     # Spring Boot REST API
├── frontend/    # React application
├── database/    # SQL schema + seed data
└── docker-compose.yml
```

## What's implemented (working skeleton)
- ✅ JWT authentication (login / register) with BCrypt password hashing
- ✅ Role-based authorization (ROLE_ADMIN, ROLE_MANAGER, ROLE_EMPLOYEE)
- ✅ Product module: full CRUD, pagination, search, low-stock flag
- ✅ Category module: full CRUD
- ✅ Global exception handling with clean JSON error responses
- ✅ Swagger/OpenAPI docs at `/swagger-ui.html`
- ✅ React login/register pages, protected dashboard route, product table with search + pagination
- ✅ Full MySQL schema for every module (users, products, purchases, sales, stock, invoices, payments, audit logs, notifications)
- ✅ Docker + Docker Compose for one-command local startup

## What's stubbed (folders ready, to be built module-by-module)
Supplier, Customer, Purchase Order, Sales Order, Stock/Inventory Transactions, Invoice, Payment, Reports, Notifications, Audit Log — controllers/services/repositories follow the exact same pattern as Product, so each is quick to add.

## How to run locally

### Option 1: Docker (recommended)
```bash
docker-compose up --build
```
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html

### Option 2: Manual
**Backend:**
```bash
cd backend
# Update src/main/resources/application.properties with your MySQL credentials
mvn spring-boot:run
```

**Database:**
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed-data.sql
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

## Default Login
After running `seed-data.sql`, an admin user is seeded. Update its BCrypt password hash to match your own password before using it (see comments in `seed-data.sql`), or simply register a new account via `/api/auth/register` and promote it to ROLE_ADMIN in the database.

## Next Steps
This is Module 7 (Backend Development) + Module 6 (Frontend) foundation. Continue with Supplier → Customer → Purchase → Sales → Stock → Invoice → Reports modules, following the same Controller → Service → Repository → Entity → DTO pattern already used for Product.
