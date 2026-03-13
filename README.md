# Full-Stack Restaurant Order Management System

## Project Overview
This project is a comprehensive Full-Stack Web Application designed to manage an interactive restaurant menu, process customer checkout validations, and provide an administrative dashboard for real-time entity manipulation.

Built with **Angular 17** and an **ASP.NET Core Web API**, the system demonstrates modern component-based frontend architecture and a robust, RESTful backend powered by Entity Framework Core. 

---

## 🚀 Key Features

### 🍽️ Interactive Customer Menu
- Dynamic visual rendering of available restaurant items retrieved securely from the SQL database via the .NET API.
- Live Cart State Management using Angular Services and RxJS Observables.

### 🛒 Checkout & Form Validation
- Secure form validation requiring Full Name and Contact Email before order submission.
- Real-time cart reflection allowing users to review their items and total cost.
- Native browser alerts capturing invalid empty form submissions and confirming successful API database transactions.

### 🔐 Administrative Dashboard
- Dedicated `/admin` route for restaurant managers to oversee the system.
- Live CRUD (Create, Read, Update, Delete) capabilities to instantly add new Menu Items to the database, physically reflecting on the customer-facing Menu Page in real-time.

### ⚙️ CI/CD Pipeline Integration
- Features a complete `.gitlab-ci.yml` CI/CD Pipeline.
- **Restore:** Ephemeral container initialization and NuGet dependency mapping.
- **Build:** Automated MSBuild compilation of the C# Backend.
- **Test:** Automated test suite validation checks.
- **Publish:** Ready-to-deploy artifact generation.

---

## 🛠️ Technology Stack

**Frontend Layer:**
- **Framework:** Angular 17
- **Language:** TypeScript
- **Styling:** Custom Vanilla CSS Design System (Premium UI Tokens, Flexbox, Dynamic Hover States)
- **State Management:** RxJS

**Backend Layer:**
- **Framework:** ASP.NET Core 10 Web API
- **Language:** C#
- **ORM:** Entity Framework Core (EF Core)
- **Database:** LocalDB / SQL Server

**DevOps & Tools:**
- **Version Control:** Git
- **CI/CD:** GitLab CI/CD Pipeline
- **Package Managers:** npm, NuGet

---

## 💻 Local Development Setup

To run this application locally on your machine, you must run both the Frontend and Backend servers simultaneously.

### 1. Start the ASP.NET Core Backend
From the root of the project, navigate to the `backend` directory and start the C# server:
```bash
cd backend
dotnet restore
dotnet run
```
*The backend API will typically start on `http://localhost:5184`.*

### 2. Start the Angular Frontend
Open a **new terminal window**, navigate to the `frontend` directory, install dependencies, and start the development server:
```bash
cd frontend
npm install
npm start
```
*The frontend application will be instantly accessible at `http://localhost:4200`.*

---

## 🎨 Design Philosophy
The application eschews generic framework defaults (like Bootstrap or Tailwind) in favor of a handcrafted, highly cohesive Custom CSS architecture. Every component (from the interactive menu cards to the checkout forms) utilizes a unified token system guaranteeing a modern, premium aesthetic characterized by deliberate whitespace, soft box-shadows, and responsive flexbox layouts.
