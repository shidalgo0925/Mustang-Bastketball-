/**
 * Mustang Basketball Academy - Entry point
 */
import './css/main.css';
import { initNav } from './js/nav.js';
import { initLightbox } from './js/lightbox.js';
import { initForm } from './js/form.js';


document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initLightbox();
  initForm();
});
