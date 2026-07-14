# Loan Application Dashboard

Loan Application Dashboard is an Angular 21 standalone application developed as an enterprise-style loan management system.

The application allows users to:

- View loan applications
- Filter loan applications
- View dashboard summary cards
- Manage loan status
- View applicant details
- Responsive dashboard for desktop and mobile

---

# Tech Stack

- Angular 21
- TypeScript
- Angular Signals
- Angular Material
- RxJS
- JSON Server (Mock API)
- SCSS

---

# Project Structure

```
src
│
├── app
│   ├── core
│   │   ├── models
│   │   ├── services
│   │   └── interceptors
│   │
│   ├── features
│   │   └── dashboard
│   │
│   ├── layout
│   │
│   ├── shared
│   │
│   └── app.routes.ts
│
├── public
│   └── db.json
│
└── assets
```

---

# Prerequisites

Install the following before running the project.

- Node.js (Latest LTS)
- Angular CLI

Check versions

```bash
node -v

npm -v

ng version
```

---

# Install Project

Clone the repository

```bash
git clone <repository-url>
```

Go to project folder

```bash
cd LoanApplication
```

Install dependencies

```bash
npm install
```

---

# Start JSON Server

This project uses JSON Server as a mock backend.

Install JSON Server globally

```bash
npm install -g json-server
```

Run JSON Server

```bash
json-server --watch public/db.json --port 3000
```

JSON API

```
http://localhost:3000
```

Example APIs

```
GET http://localhost:3000/summary

GET http://localhost:3000/leads
```

---

# Start Angular Application

Run

```bash
ng serve
```

Application URL

```
http://localhost:4200
```

---

# Running Both Servers

Open two terminals.

### Terminal 1

```bash
json-server --watch public/db.json --port 3000
```

### Terminal 2

```bash
ng serve
```

---

# Build Project

```bash
ng build
```

Production build will be generated inside

```
dist/
```

---

# Features

- Dashboard Summary Cards
- Loan Applications Table
- Filter Dialog
- Loan Status
- Responsive Layout
- Angular Signals
- Material Design
- JSON Server Integration

---

# Folder Details

## core

Contains

- Services
- Models
- Interceptors

---

## shared

Reusable components

- Dialogs
- Common Components

---

## features

Contains feature modules.

Current Feature

```
Dashboard
```

---

# Mock Database

Location

```
public/db.json
```

Contains

- Summary Cards
- Loan Applications

---

# Useful Commands

Install dependencies

```bash
npm install
```

Run Angular

```bash
ng serve
```

Run JSON Server

```bash
json-server --watch public/db.json --port 3000
```

Build

```bash
ng build
```

Run Tests

```bash
ng test
```

---

# Screens

- Dashboard
- Summary Cards
- Loan Applications Table
- Filter Dialog

---

# Author

Anuj Avasthy

Senior UI Developer

Angular | TypeScript | RxJS | Angular Material