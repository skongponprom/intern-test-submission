import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { mockUsers, initialTasks, mockLoginApi } from './mockData';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [tasks, setTasks] = useState(initialTasks);

  return (
    <BrowserRouter>
      <div style={{ maxWidth: '650px', margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
          <h2 style={{ margin: 0 }}>ระบบจัดการ Task</h2>
          {currentUser && (
            <div>
              <span><b>{currentUser.username}</b> ({currentUser.role}) </span>
              <button onClick={() => setCurrentUser(null)} style={{ marginLeft: '8px', cursor: 'pointer' }}>Logout</button>
            </div>
          )}
        </div>

        <Routes>
          <Route path="/" element={<LoginPage currentUser={currentUser} setCurrentUser={setCurrentUser} />} />
          <Route 
            path="/admin" 
            element={
              currentUser?.role === 'admin' ? (
                <AdminDashboard tasks={tasks} setTasks={setTasks} />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          <Route 
            path="/employee" 
            element={
              currentUser?.role === 'employee' ? (
                <EmployeeDashboard currentUser={currentUser} tasks={tasks} setTasks={setTasks} />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function LoginPage({ currentUser, setCurrentUser }) {
  const [selectedUserId, setSelectedUserId] = useState(mockUsers[0].id);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (currentUser) {
    return <Navigate to={currentUser.role === 'admin' ? '/admin' : '/employee'} />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await mockLoginApi(selectedUserId);
      setCurrentUser(user);
      navigate(user.role === 'admin' ? '/admin' : '/employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h3>เข้าสู่ระบบ (จำลอง Role)</h3>
      <form onSubmit={handleLogin}>
        <select value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} style={{ padding: '8px', marginRight: '8px' }}>
          {mockUsers.map(u => (
            <option key={u.id} value={u.id}>{u.username} ({u.role})</option>
          ))}
        </select>
        <button type="submit" disabled={loading} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          {loading ? 'กำลังเข้าสู่ระบบ...' : 'Login'}
        </button>
      </form>
    </div>
  );
}

function AdminDashboard({ tasks, setTasks }) {
  const [title, setTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState(2);

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask = {
      id: Date.now(),
      title,
      assignedTo: Number(assignedTo),
      status: 'To Do'
    };
    setTasks([...tasks, newTask]);
    setTitle('');
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Admin Dashboard (สร้างและมอบหมายงาน)</h3>
      <form onSubmit={handleCreateTask} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="ระบุชื่องาน..." 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          style={{ flex: 1, padding: '8px' }}
        />
        <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} style={{ padding: '8px' }}>
          {mockUsers.filter(u => u.role === 'employee').map(u => (
            <option key={u.id} value={u.id}>{u.username}</option>
          ))}
        </select>
        <button type="submit" style={{ padding: '8px 16px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
          เพิ่ม Task
        </button>
      </form>
      <h4>รายการ Task ทั้งหมด</h4>
      <ul>
        {tasks.map(t => (
          <li key={t.id} style={{ margin: '8px 0' }}>
            {t.title} | ผู้รับผิดชอบ ID: {t.assignedTo} | สถานะ: <b>{t.status}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EmployeeDashboard({ currentUser, tasks, setTasks }) {
  const myTasks = tasks.filter(t => t.assignedTo === currentUser.id);

  const toggleStatus = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'To Do' ? 'Done' : 'To Do' } : t));
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Employee Dashboard (งานของฉัน)</h3>
      {myTasks.length === 0 ? <p>ไม่มีงานที่ได้รับมอบหมาย</p> : (
        <ul style={{ padding: 0, listStyle: 'none' }}>
          {myTasks.map(t => (
            <li key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
              <span>{t.title} - สถานะ: <b>{t.status}</b></span>
              <button onClick={() => toggleStatus(t.id)} style={{ cursor: 'pointer' }}>
                เปลี่ยนเป็น {t.status === 'To Do' ? 'Done' : 'To Do'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
