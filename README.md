# Internship Test Submission

## Tech Stack Justification
- **Frontend Framework:** React (Vite) เพื่อความรวดเร็วในการพัฒนา มีโครงสร้าง Component ที่ชัดเจน
- **Routing & Route Guard:** React Router DOM ใช้สำหรับสร้าง Protected Route แยกสิทธิ์ระหว่าง Admin และ Employee
- **State Management:** React useState จัดการข้อมูล Mock Data ภายในแอปพลิเคชัน

## Database Schema (Section 2)

```sql
-- 1. ตาราง Users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'employee')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. ตาราง Projects
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_by INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. ตาราง Tasks
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    status VARCHAR(20) DEFAULT 'To Do' CHECK (status IN ('To Do', 'Done')),
    assigned_to INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);