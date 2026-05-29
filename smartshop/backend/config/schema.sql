-- ============================================================
--  SMARTSHOP SALES MANAGEMENT SYSTEM — Database Schema
--  Run: mysql -u root -p < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS smartshop_db;
USE smartshop_db;

-- ── Users (admin login) ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)        NOT NULL,
  email      VARCHAR(150) UNIQUE NOT NULL,
  password   VARCHAR(255)        NOT NULL,
  role       ENUM('admin','staff') DEFAULT 'staff',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Categories ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Products ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  product_name  VARCHAR(200)   NOT NULL,
  category_id   INT            NOT NULL,
  quantity      INT            NOT NULL DEFAULT 0,
  price         DECIMAL(10,2)  NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
);

-- ── Customers ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS customers (
  id                INT AUTO_INCREMENT PRIMARY KEY,
  full_name         VARCHAR(150) NOT NULL,
  phone_number      VARCHAR(20),
  email             VARCHAR(150),
  address           TEXT,
  registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Sales ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS sales (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  customer_id  INT            NOT NULL,
  product_id   INT            NOT NULL,
  quantity     INT            NOT NULL,
  unit_price   DECIMAL(10,2)  NOT NULL,
  total_price  DECIMAL(10,2)  NOT NULL,
  sale_date    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT,
  FOREIGN KEY (product_id)  REFERENCES products(id)  ON DELETE RESTRICT
);

-- ── Seed: Default Admin User (password: admin123) ────────────────
INSERT IGNORE INTO users (name, email, password, role) VALUES
  ('Admin', 'admin@smartshop.com', '$2a$10$ylzidmK/vBD7cWGrIPL6YeBj/R8Eri8CK.KACeTgU.e.vOXofvyyG', 'admin');
-- NOTE: The above password hash is for "admin123".
-- After setup, register a real admin via POST /api/auth/register then update role in DB.

-- ── Seed: Categories ─────────────────────────────────────────────
INSERT IGNORE INTO categories (name) VALUES
  ('Phones'), ('Laptops'), ('Televisions'), ('Accessories'), ('Tablets');

-- ── Seed: Sample Customers ───────────────────────────────────────
INSERT IGNORE INTO customers (full_name, phone_number, email, address) VALUES
  ('Jean Pierre Habimana', '+250788000001', 'jean@example.com', 'Kigali, Gasabo'),
  ('Marie Claire Uwase',   '+250788000002', 'marie@example.com','Kigali, Nyarugenge'),
  ('Eric Nshimiyimana',    '+250788000003', 'eric@example.com', 'Musanze');

-- ── Seed: Sample Products ────────────────────────────────────────
INSERT IGNORE INTO products (product_name, category_id, quantity, price) VALUES
  ('Samsung Galaxy A54',  1, 50, 450000),
  ('iPhone 14',           1, 20, 1200000),
  ('HP Laptop 15',        2, 30, 850000),
  ('Dell XPS 13',         2, 15, 1500000),
  ('Samsung 55" TV',      3, 10, 700000),
  ('USB-C Cable',         4, 200, 5000),
  ('Wireless Earbuds',    4, 80, 35000),
  ('iPad Air',            5, 25, 950000);

-- ── Seed: Sample Sales ───────────────────────────────────────────
INSERT IGNORE INTO sales (customer_id, product_id, quantity, unit_price, total_price, sale_date) VALUES
  (1, 1, 2, 450000, 900000,  '2026-05-01 10:00:00'),
  (2, 3, 1, 850000, 850000,  '2026-05-10 14:30:00'),
  (3, 6, 5, 5000,   25000,   '2026-05-15 09:00:00'),
  (1, 7, 1, 35000,  35000,   '2026-05-20 11:00:00'),
  (2, 2, 1, 1200000,1200000, '2026-05-25 16:00:00'),
  (3, 5, 1, 700000, 700000,  '2026-05-28 13:00:00');
