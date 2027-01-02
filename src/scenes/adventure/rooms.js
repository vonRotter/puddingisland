import './story1.js';
import './story2.js';
import './story3.js';
import './story4.js';
import './story5.js';
import { quay } from './room1.js';
import { square, shop } from './room2.js';
import { club, ear } from './room3.js';
import { top, mine } from './room4.js';
import { beach, class5, school } from './room5.js';

// Every place, and where each chapter starts.
export const ROOMS = { quay, square, shop, club, ear, top, mine, beach, class: class5, school };
export const CHAPTERS = { 1: { room: 'quay' }, 2: { room: 'square' }, 3: { room: 'club' }, 4: { room: 'top' }, 5: { room: 'beach' } };
