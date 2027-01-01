import './story1.js';
import './story2.js';
import './story3.js';
import { quay } from './room1.js';
import { square, shop } from './room2.js';
import { club, ear } from './room3.js';

// Every place, and where each chapter starts.
export const ROOMS = { quay, square, shop, club, ear };
export const CHAPTERS = { 1: { room: 'quay' }, 2: { room: 'square' }, 3: { room: 'club' } };
