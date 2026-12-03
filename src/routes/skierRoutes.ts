import { Router } from 'express';
import { store } from '../store.js';
import { TypeSubscription } from '../types.js';

export const skierRouter = Router();

skierRouter.post('/add', (req, res) => {
  const skier = store.addSkier(req.body ?? {});
  res.json(skier);
});

skierRouter.post('/addAndAssign/:numCourse', (req, res) => {
  const skier = store.addSkierAndAssignToCourse(req.body ?? {}, Number(req.params.numCourse));
  res.json(skier);
});

skierRouter.put('/assignToSub/:numSkier/:numSub', (req, res) => {
  const skier = store.assignSkierToSubscription(
    Number(req.params.numSkier),
    Number(req.params.numSub),
  );
  res.json(skier);
});

skierRouter.put('/assignToPiste/:numSkier/:numPiste', (req, res) => {
  const skier = store.assignSkierToPiste(
    Number(req.params.numSkier),
    Number(req.params.numPiste),
  );
  res.json(skier);
});

skierRouter.get('/getSkiersBySubscription', (req, res) => {
  const typeSubscription = req.query.typeSubscription as TypeSubscription;
  res.json(store.retrieveSkiersBySubscriptionType(typeSubscription));
});

skierRouter.get('/get/:idSkier', (req, res) => {
  res.json(store.retrieveSkier(Number(req.params.idSkier)));
});

skierRouter.delete('/delete/:idSkier', (req, res) => {
  store.removeSkier(Number(req.params.idSkier));
  res.status(200).send();
});

skierRouter.get('/all', (_req, res) => {
  res.json(store.retrieveAllSkiers());
});
