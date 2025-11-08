# Admin Platform

**GitHub:** [https://github.com/komallbaid/admin-platform-rbac](https://github.com/komallbaid/admin-platform-rbac)

**A dynamic low-code CRUD platform with Role-Based Access Control (RBAC)**  
*Easily manage data models and permissions from a clean web UI.*

---

## 🎥 Demo Video

[Watch Demo on YouTube](https://youtu.be/8TSmWpD6dpI)

---

## 🚀 Overview

This project is an auto-generated admin platform that lets you:
- **Create, view, edit, and delete records** for multiple models
- **Enforce RBAC**: different roles (admin, manager, user) have tailored permissions for every action
- **Extensible**: Add more models/relations and see the UI update automatically

Built for SDE assignment: *Auto-Generated CRUD + RBAC Platform*.

---

## ✨ Features

- **Modern React + Node/Express/Prisma stack**
- **Admin dashboard** supporting any model: Users, Products, etc.
- **Full CRUD** (Create, Read, Update, Delete) UI and API out of the box
- **RBAC** permissions, both client and server
    - **Admin**: full access (CRUD)
    - **Manager**: read & update
    - **User**: read-only (cannot edit or delete)
- **Live editable tables**: inline edit, delete, instant feedback
- **Persistent data** via PostgreSQL/Prisma

---

## 📚 How It Works

- **Three Roles:**
    - **Admin:** Full control—create, edit, delete, and view all records.
    - **Manager:** Edit and view only—cannot create or delete records.
    - **User:** Read-only—no create, edit, or delete permissions.
- **UI adapts instantly:** CRUD buttons and features show/hide depending on current role.

---

## ⚡ Workflow (Screenshots)

### Admin (All CRUD Powers)
![Admin dashboard](./screenshots/Admin_Platform.png)
*CRUD, Edit, Delete available.*

###  Manager (Edit Only)
![Manager edit](./screenshots/Manager_Edit_Only.png)
*Edit enabled, no Delete.*

### User (View Only)
![User view](./screenshots/User_Read_Only.png)
*Read-only, no write/delete buttons.*

### Delete Record
![Delete Record](./screenshots/delete.png)

### Permissions/Role Selector
![Permission Screen](./screenshots/Permission.png)

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite, TypeScript, Tailwind)
- **Backend:** Node.js, Express, Prisma ORM
- **Database:** PostgreSQL
- **Auth/RBAC:** Simple context + permissions utility

---

## 📦 Project Structure

admin-frontend/
  src/
    components/
      ModelTable.tsx    // Universal CRUD table with RBAC/inline edit
      RoleSelector.tsx  // Switch role/user for demoing RBAC
      ...
backend/
  prisma/
    schema.prisma      // Models: User, Product, relations
  server.ts            // REST API with RBAC per route


---

## 🚦 Getting Started

### Step 1: Clone Repo

git clone https://github.com/komallbaid/admin-platform-rbac.git


### Step 2: Setup PostgreSQL
- Install PostgreSQL if not installed.
- Create a database (e.g. `crud_rbac_platform`).

### Step 3: Configure Backend `.env`
- In `/backend`, add:
DATABASE_URL=postgresql://YOUR_USER:YOUR_PASS@localhost:5432/crud_rbac_platform

*(Replace with your real username/password.)*

### Step 4: Install Dependencies
- In `/backend`:

```
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

- In `/admin-frontend`:

```
npm install
npm run dev
```

### Step 5: Open Frontend
- Visit `http://localhost:YOUR_FRONTEND_PORT` (usually `localhost:5173` for Vite).

---

## 📝 Example Roles

| Role    | Can Create | Can Read | Can Update | Can Delete |
|---------|------------|----------|------------|------------|
| admin   | ✅         | ✅      | ✅         | ✅         |
| manager |            | ✅      | ✅         |            |
| user    |            | ✅      |            |            |

---

## 🏗️ How to Create & Publish Models

- **Via UI:** Use the dashboard model selector to add/publish a new model.
- **Backend:** Place new `.json` model file in `/backend/models` (e.g., `Product.json`).
- **Auto registration:** Backend automatically detects new files/models, exposes CRUD endpoints and updates frontend table.

---

## 💾 How File Write Works

- Model definitions are written as JSON in `/backend/models`.
- When a new model is created or edited, the backend saves the file and serves it as a RESTful resource.

---

## 🔀 How Dynamic CRUD Endpoints are Registered

- The backend scans `/backend/models` at startup and when files change.
- For every detected model, corresponding CRUD endpoints are auto-generated and served (e.g., `/api/product`, `/api/user`).

---

## 🗂️ Sample Model Files

- Example: `/backend/models/Product.json`
  ```
  {
    "name": "Test Laptop",
    "price": 55000,
    "createdBy": "admin"
  }
  ```
- Add more models in the same way!

---

## 📸 More Screenshots

- Dashboard home: ![Dashboard](/screenshots/Admin_Platform.png)
- Deleting a record: ![Create Product](/screenshots/delete.png)
- Inline edit: ![Edit Table](/screenshots/Edit.png)

---


## 💡 Notes

- Add more models/tables via your `schema.prisma` and enjoy auto-generated CRUD
- Inline editing and live DB sync included
- RBAC can be extended in `utils/permissions.ts`
- All code, migrations, and configs are provided and documented

---

## 🧑‍💻 Author

- Komal Baid
- Made with love.
---

