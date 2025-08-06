// routes/employeeRoutes.js
const express = require('express');
const Employee = require('../models/Employee');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// Get all employees (Admin only)
router.get('/', protect, admin, async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching employees' });
  }
});

// Add a new employee (Admin only)
router.post('/', protect, admin, async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const employeeExist = await Employee.findOne({ email });
    if (employeeExist) {
      return res.status(400).json({ message: 'Employee already exists' });
    }

    const employee = new Employee({ name, email, password, role });
    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Error adding employee' });
  }
});

// Update employee (Admin only)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Error updating employee' });
  }
});

// Delete employee (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: 'Employee deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting employee' });
  }
});

module.exports = router;
