import express from 'express';
import {
  getAllFaculty,
  getFacultyById,
  getFacultyByName,
  getFacultyTimetableByDay,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  getAllDesignations,
  getFacultyStats
} from '../controllers/facultyController.js';

const router = express.Router();

// Stats and aggregations
router.get('/stats/summary', getFacultyStats);
router.get('/designations/all', getAllDesignations);

// Search routes
router.get('/search/:name', getFacultyByName);

// CRUD routes
router.route('/')
  .get(getAllFaculty)
  .post(createFaculty);

router.route('/:id')
  .get(getFacultyById)
  .put(updateFaculty)
  .delete(deleteFaculty);

// Timetable specific routes
router.get('/:id/timetable/:day', getFacultyTimetableByDay);

export default router;
