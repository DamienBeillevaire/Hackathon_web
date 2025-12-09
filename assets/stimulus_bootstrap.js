import { startStimulusApp } from '@symfony/stimulus-bundle';
import CardHoverController from './controllers/card_hover_controller.js';
const app = startStimulusApp();
// register any custom, 3rd party controllers here
// app.register('some_controller_name', SomeImportedController);
app.register('card', CardHoverController);
