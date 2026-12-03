import { Router } from 'express';
import { store } from '../store.js';

export const pisteRouter = Router();

pisteRouter.post('/add', (req, res) => {
  const piste = store.addPiste(req.body ?? {});
  res.json(piste);
});

pisteRouter.get('/all', (_req, res) => {
  res.json(store.retrieveAllPistes());
});

pisteRouter.get('/get/:idPiste', (req, res) => {
  const piste = store.retrievePiste(Number(req.params.idPiste));
  res.json(piste);
});

pisteRouter.delete('/delete/:idPiste', (req, res) => {
  store.removePiste(Number(req.params.idPiste));
  res.status(200).send();
});
