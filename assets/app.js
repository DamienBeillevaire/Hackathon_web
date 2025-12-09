import './stimulus_bootstrap.js';
/*
 * Welcome to your app's main JavaScript file!
 *
 * This file will be included onto the page via the importmap() Twig function,
 * which should already be in your base.html.twig.
 */
import './styles/app.css';

console.log('This log comes from assets/app.js - welcome to AssetMapper! 🎉');

import { Application } from '@hotwired/stimulus'
import { definitionsFromGlob } from '/vendor/@hotwired/stimulus/stimulus-loading'
window.Stimulus = Application.start()
window.Stimulus = Application.start()
const controllers = import.meta.glob('./controllers/**/*_controller.js', { eager: true })
controllers.forEach((definition) => Stimulus.register(definition.default.identifier, definition.default))
