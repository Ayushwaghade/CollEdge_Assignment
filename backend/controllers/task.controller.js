const Task = require('../models/Task');

// @desc    Get all tasks (with optional status filtering & sorting)
// @route   GET /api/tasks
exports.getTasks = async (req, res) => {
  try {
    const query = {};
    
    // Status filter
    if (req.query.status && ['pending', 'in-progress', 'completed'].includes(req.query.status)) {
      query.status = req.query.status;
    }

    // Sort options
    let sortOptions = { createdAt: -1 }; // Default: newest first
    if (req.query.sort === 'dueDate') {
      // Sort by due date (ascending: nearest first), push tasks without due dates to the end
      sortOptions = { dueDate: 1, createdAt: -1 };
    } else if (req.query.sort === 'createdAt') {
      sortOptions = { createdAt: -1 };
    }

    const tasks = await Task.find(query).sort(sortOptions);
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Server Error: ' + err.message });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(500).json({ message: 'Server Error: ' + err.message });
  }
};

// @desc    Create task
// @route   POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;
    
    // Explicit validation helper if needed (though mongoose schema validates)
    const task = await Task.create({
      title,
      description,
      status,
      dueDate: dueDate || undefined
    });
    
    res.status(201).json(task);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server Error: ' + err.message });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Update fields
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    
    // Mongoose field update for optional dates
    if (dueDate !== undefined) {
      task.dueDate = dueDate || undefined;
    }

    await task.save();
    res.status(200).json(task);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(500).json({ message: 'Server Error: ' + err.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await task.deleteOne();
    res.status(200).json({ message: 'Task removed successfully' });
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(500).json({ message: 'Server Error: ' + err.message });
  }
};
