import { Router } from 'express';
import { store } from '../store.js';
import { TypeSubscription } from '../types.js';

export const subscriptionRouter = Router();

subscriptionRouter.post('/add', (req, res) => {
  const subscription = store.addSubscription(req.body ?? {});
  res.json(subscription);
});

subscriptionRouter.get('/get/:idSubscription', (req, res) => {
  res.json(store.retrieveSubscriptionById(Number(req.params.idSubscription)));
});

subscriptionRouter.get('/all/:typeSub', (req, res) => {
  const typeSub = req.params.typeSub as TypeSubscription;
  res.json(store.getSubscriptionByType(typeSub));
});

subscriptionRouter.put('/update', (req, res) => {
  res.json(store.updateSubscription(req.body ?? {}));
});

subscriptionRouter.get('/all/:date1/:date2', (req, res) => {
  res.json(store.retrieveSubscriptionsByDates(req.params.date1, req.params.date2));
});
