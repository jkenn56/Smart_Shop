# 🛒 SMARTSHOP Sales Management System
**Level 5 SOD — National Practical Exam**  
Stack: React JS + Node JS + MySQL

---

## ⚡ Setup in 3 Steps

### Step 1 — Database
```bash
mysql -u root -p < backend/config/schema.sql
```
This creates `smartshop_db` with all tables and seed data.

### Step 2 — Backend
```bash
cd backend
cp .env.example .env        # edit DB credentials
npm install
npm run dev                 # runs on http://localhost:5000
```

### Step 3 — Frontend
```bash
cd frontend
npm install
npm start                   # runs on http://localhost:3000
```

---

## 🔑 First Login

Use the seeded admin account:
```text
Email: admin@smartshop.com
Password: admin123
```

Or register via `POST /api/auth/register`, then promote to admin:
```sql
USE smartshop_db;
UPDATE users SET role='admin' WHERE email='your@email.com';
```
Then log in with your credentials.

---

## 📋 Features Implemented

### ✅ 1. Product Management
- Add, Edit, Delete products
- Category as `<select>` (FK to categories table)
- View all products with category name

### ✅ 2. Customer Management
- Register, Update, Delete customers
- Search by name / phone / email
- Fields: Full Name, Phone, Email, Address, Registration Date

### ✅ 3. Sales Management
- Record a sale: select customer + select product (both FK `<select>`)
- Price auto-calculated from product price × quantity
- Stock automatically deducted on sale
- View all sales history

### ✅ 4. Reports
| Report | Description |
|--------|-------------|
| A. Daily Report   | Filter sales by a specific date |
| B. Monthly Report | Filter by start date → end date |
| C. Stock Report   | Available stock vs sold stock |
| D. Customer Report| All purchases by selected customer |

### ✅ 5. Dashboard
- Total Products, Customers, Sales, Revenue
- Recent 5 sales

---

## 🗄️ Database Schema

```
categories ──► products ──► sales ◄── customers
                                 ↑
                              users (login)
```

| Table      | Key Fields |
|------------|-----------|
| users      | id, name, email, password, role |
| categories | id, name |
| products   | id, product_name, category_id (FK), quantity, price |
| customers  | id, full_name, phone_number, email, address |
| sales      | id, customer_id (FK), product_id (FK), quantity, unit_price, total_price |

---

## 🔗 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/register | Register |
| GET  | /api/products | List products |
| POST | /api/products | Create product |
| PUT  | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| GET  | /api/products/categories | List categories |
| GET  | /api/customers?search= | List/search customers |
| POST | /api/customers | Register customer |
| PUT  | /api/customers/:id | Update customer |
| DELETE | /api/customers/:id | Delete customer |
| GET  | /api/sales | List all sales |
| POST | /api/sales | Record a sale |
| GET  | /api/reports/dashboard | Dashboard stats |
| GET  | /api/reports/daily?date= | Daily report |
| GET  | /api/reports/monthly?start_date=&end_date= | Monthly report |
| GET  | /api/reports/stock | Stock report |
| GET  | /api/reports/customer?customer_id= | Customer report |

---

## 🎨 UI Design
- **Dark navy** (`#0f2044`) — sidebar, navbar
- **Mid blue** (`#1a3a6b`) — card headers, top bar
- **Bright sky blue** (`#38bdf8`) — buttons, active nav, accents
- Tailwind CSS throughout
