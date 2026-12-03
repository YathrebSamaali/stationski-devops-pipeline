import { Router } from 'express';
import { store } from '../store.js';

export const instructorRouter = Router();

instructorRouter.post('/add', (req, res) => {
  const instructor = store.addInstructor(req.body ?? {});
  res.json(instructor);
});

instructorRouter.put('/addAndAssignToCourse/:numCourse', (req, res) => {
  const instructor = store.addInstructorAndAssignToCourse(
    req.body ?? {},
    Number(req.params.numCourse),
  );
  res.json(instructor);
});

instructorRouter.get('/all', (_req, res) => {
  res.json(store.retrieveAllInstructors());
});

instructorRouter.put('/update', (req, res) => {
  const updated = store.updateInstructor(req.body ?? {});
  res.json(updated);
});

instructorRouter.get('/get/:idInstructor', (req, res) => {
  const instructor = store.retrieveInstructor(Number(req.params.idInstructor));
  res.json(instructor);
});
