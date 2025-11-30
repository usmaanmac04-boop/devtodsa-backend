const express = require('express');
const router = express.Router();
const {
  getProblems,
  getProblemById,
  createProblem,
  updateProblem,
  deleteProblem
} = require('../controllers/problemController');

// Public routes
router.get('/', getProblems);
router.get('/:id', getProblemById);

// Admin routes (we'll add auth middleware later)
router.post('/', createProblem);
router.put('/:id', updateProblem);
router.delete('/:id', deleteProblem);

module.exports = router;