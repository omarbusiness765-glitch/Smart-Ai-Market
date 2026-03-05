const express = require('express');
const router = express.Router();
const { createProject, getProjects, getProjectById } = require('../controllers/clientController');
const authMiddleware = require('../middleware/authMiddleware');
const { projectValidation } = require('../middleware/validationMiddleware');

router.get('/projects', getProjects);
router.get('/projects/:id', getProjectById);
router.post('/projects', authMiddleware, projectValidation, createProject);

module.exports = router;
