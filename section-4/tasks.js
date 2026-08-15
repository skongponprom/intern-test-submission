const express = require('express');
const router = express.Router();
const db = require('../db');

// PATCH /api/tasks/:id/status
router.patch('/api/tasks/:id/status', async (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const { newStatus } = req.body;
  
  const userId = req.user ? req.user.id : Number(req.body.userId);
  const userRole = req.user ? req.user.role : req.body.userRole;

  if (isNaN(taskId)) {
    return res.status(400).json({ message: 'Invalid Task ID' });
  }

  const validStatuses = ['To Do', 'In Progress', 'Done'];
  if (!validStatuses.includes(newStatus)) {
    return res.status(400).json({ message: 'Invalid status value' });
  }

  try {
    const result = await db.query('SELECT * FROM tasks WHERE id = $1', [taskId]);
    const task = result.rows[0];

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const isAdmin = userRole === 'admin';
    const isOwner = task.assigned_to === userId;

    if (isAdmin || isOwner) {
      const updateResult = await db.query(
        'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *',
        [newStatus, taskId]
      );

      return res.status(200).json({
        message: 'Status updated successfully',
        task: updateResult.rows[0],
        updatedBy: { id: userId, role: userRole }
      });
    } else {
      return res.status(403).json({ message: 'No permission to edit this task' });
    }
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
