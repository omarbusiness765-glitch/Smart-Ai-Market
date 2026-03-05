const Project = require('../models/Project');
const Client = require('../models/Client');

const createProject = async (req, res) => {
    try {
        if (req.user.role !== 'client') {
            return res.status(403).json({ error: 'Only clients can post projects' });
        }

        const { title, description, budget } = req.body;
        // Assume req.user.clientId exists from an extended auth middleware,
        // For simplicity, passing a mock explicit clientId or resolving from User
        const { clientId } = req.body;

        if (!title || !description || !budget || !clientId) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newProject = await Project.create(clientId, title, description, budget);
        res.status(201).json(newProject);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getProjects = async (req, res) => {
    try {
        const { status, limit, offset } = req.query;
        const projects = await Project.findAll(
            status || 'open',
            limit ? parseInt(limit) : 20,
            offset ? parseInt(offset) : 0
        );
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }
        res.json(project);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = { createProject, getProjects, getProjectById };
