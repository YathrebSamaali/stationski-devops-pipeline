import { Router } from 'express';
import { store } from '../store.js';
import { Support } from '../types.js';

export const registrationRouter = Router();

registrationRouter.put('/addAndAssignToSkier/:numSkieur', (req, res) => {
  const registration = store.addRegistrationAndAssignToSkier(
    req.body ?? {},
    Number(req.params.numSkieur),
  );
  res.json(registration);
});

registrationRouter.put('/assignToCourse/:numRegis/:numCourse', (req, res) => {
  const registration = store.assignRegistrationToCourse(
    Number(req.params.numRegis),
    Number(req.params.numCourse),
  );
  res.json(registration);
});

registrationRouter.put('/addAndAssignToSkierAndCourse/:numSkieur/:numCourse', (req, res) => {
  const registration = store.addRegistrationAndAssignToSkierAndCourse(
    req.body ?? {},
    Number(req.params.numSkieur),
    Number(req.params.numCourse),
  );
  res.json(registration);
});

registrationRouter.get('/numWeeks/:numInstructor/:support', (req, res) => {
  const support = req.params.support as Support;
  const weeks = store.numWeeksCourseOfInstructorBySupport(
    Number(req.params.numInstructor),
    support,
  );
  res.json(weeks);
});
