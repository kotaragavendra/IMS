USE inventory_db;

-- Default roles
INSERT INTO roles (name) VALUES ('ROLE_ADMIN'), ('ROLE_MANAGER'), ('ROLE_EMPLOYEE');

-- Default categories
INSERT INTO categories (name, description) VALUES
('Electronics', 'Electronic gadgets and devices'),
('Groceries', 'Daily grocery items'),
('Stationery', 'Office and school supplies');

-- Note: password below is a BCrypt hash for "admin123"
-- Generate your own with passwordEncoder.encode("yourPassword") in a @Test or CommandLineRunner.
INSERT INTO users (full_name, email, password, phone, enabled)
VALUES ('System Admin', 'admin@inventory.com', '$2a$10$7QqQwq0Zc1u1yQe1p8G0uOe8h1z1r3F3sVJmH0N9F6Y0z0z0z0z0u', '9999999999', TRUE);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r WHERE u.email = 'admin@inventory.com' AND r.name = 'ROLE_ADMIN';
