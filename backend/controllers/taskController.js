const pool = require('../config/database');

// Get all tasks (user can see own, admin can see all)
const getTasks = async (req, res, next) => {
  try {
    let query = 'SELECT id, user_id, title, description, status, priority, created_at, updated_at FROM tasks';
    let params = [];

    // Regular users can only see their own tasks
    if (req.user.role !== 'admin') {
      query += ' WHERE user_id = ?';
      params.push(req.user.id);
    }

    query += ' ORDER BY created_at DESC';

    const [tasks] = await pool.execute(query, params);

    res.json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// Get single task by ID
const getTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    let query = 'SELECT id, user_id, title, description, status, priority, created_at, updated_at FROM tasks WHERE id = ?';
    let params = [id];

    // Regular users can only access their own tasks
    if (req.user.role !== 'admin') {
      query += ' AND user_id = ?';
      params.push(req.user.id);
    }

    const [tasks] = await pool.execute(query, params);

    if (tasks.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.json({
      success: true,
      data: tasks[0]
    });
  } catch (error) {
    next(error);
  }
};

// Create new task
const createTask = async (req, res, next) => {
  try {
    const { title, description, status = 'pending', priority = 'medium' } = req.body;

    const [result] = await pool.execute(
      'INSERT INTO tasks (user_id, title, description, status, priority) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, title, description || null, status, priority]
    );

    const [tasks] = await pool.execute(
      'SELECT id, user_id, title, description, status, priority, created_at, updated_at FROM tasks WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: tasks[0]
    });
  } catch (error) {
    next(error);
  }
};

// Update task
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority } = req.body;

    // Check if task exists and user has permission
    let checkQuery = 'SELECT id, user_id FROM tasks WHERE id = ?';
    let checkParams = [id];

    if (req.user.role !== 'admin') {
      checkQuery += ' AND user_id = ?';
      checkParams.push(req.user.id);
    }

    const [existingTasks] = await pool.execute(checkQuery, checkParams);

    if (existingTasks.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found or you do not have permission to update it'
      });
    }

    // Build update query dynamically
    const updates = [];
    const values = [];

    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      values.push(status);
    }
    if (priority !== undefined) {
      updates.push('priority = ?');
      values.push(priority);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    values.push(id);
    const query = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`;

    await pool.execute(query, values);

    const [updatedTasks] = await pool.execute(
      'SELECT id, user_id, title, description, status, priority, created_at, updated_at FROM tasks WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTasks[0]
    });
  } catch (error) {
    next(error);
  }
};

// Delete task
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if task exists and user has permission
    let checkQuery = 'SELECT id, user_id FROM tasks WHERE id = ?';
    let checkParams = [id];

    if (req.user.role !== 'admin') {
      checkQuery += ' AND user_id = ?';
      checkParams.push(req.user.id);
    }

    const [existingTasks] = await pool.execute(checkQuery, checkParams);

    if (existingTasks.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found or you do not have permission to delete it'
      });
    }

    await pool.execute('DELETE FROM tasks WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
};
