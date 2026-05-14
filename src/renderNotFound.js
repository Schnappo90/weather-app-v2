// export function renderErrorPage(message) {
//   const mainSection = document.querySelector('.main-content');

//   mainSection.innerHTML = '';
//   const element = `<p class="page-not-found-msg">${message}</p>`;

//   mainSection.appendChild(element);
// }


import { renderHeader } from './renderHeader.js';
import { renderHero } from './renderHero.js';


export function renderErrorPage(message) {
  const app = document.querySelector('.app');

  app.innerHTML = `
    ${renderHeader()}
    ${renderHero()}
    <main class="main-content">
        <p class="page-not-found-msg">${message}</p>
    </main>
  `;

};
