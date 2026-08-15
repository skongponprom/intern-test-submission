export const mockUsers = [
  { id: 1, username: 'admin_boss', role: 'admin' },
  { id: 2, username: 'dev_somchai', role: 'employee' },
  { id: 3, username: 'dev_somying', role: 'employee' }
];

export const initialTasks = [
  { id: 101, title: 'ออกแบบ Database Schema', assignedTo: 2, status: 'To Do' },
  { id: 102, title: 'พัฒนาหน้า UI Login', assignedTo: 2, status: 'Done' },
  { id: 103, title: 'ทดสอบ Route Guard', assignedTo: 3, status: 'To Do' }
];

export const mockLoginApi = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find((u) => u.id === Number(userId));
      if (user) resolve(user);
      else reject(new Error('User not found'));
    }, 500);
  });
};
