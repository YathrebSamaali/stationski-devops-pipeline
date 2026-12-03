import { Router } from 'express';
import { store } from '../store.js';

export const courseRouter = Router();

courseRouter.post('/add', (req, res) => {
  const course = store.addCourse(req.body ?? {});
  res.json(course);
});

courseRouter.get('/all', (_req, res) => {
  res.json(store.retrieveAllCourses());
});

courseRouter.put('/update', (req, res) => {
  const updated = store.updateCourse(req.body ?? {});
  res.json(updated);
});

courseRouter.get('/get/:idCourse', (req, res) => {
  const course = store.retrieveCourse(Number(req.params.idCourse));
  res.json(course);
});

courseRouter.delete('/delete/:idCourse', (req, res) => {
  store.deleteCourse(Number(req.params.idCourse));
  res.status(200).send();
});
