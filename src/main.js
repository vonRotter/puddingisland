import { Shell } from './core/shell.js';
import { AdventureScene } from './scenes/adventure.js';

window.game = new Shell({ game: 'puddingisland', key: 'adventure', Scene: AdventureScene });
