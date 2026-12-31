/* Finding elements inside the panel. */
import { app } from './state';

export const setRoot = (element) => {
  app.root = element;
};

export const find = (q, r = app.root) => r.querySelector(q);
export const findAll = (q, r = app.root) => [...r.querySelectorAll(q)];
