import logo from './icons/logo.svg';

export const renderHeader = () => {
  return `
    <header class="header">
      <h1 class="header__logo">
        <img src="${logo}" alt="">
      </h1>

      <div class="temperature-toggle" role="group" aria-label="Temperature unit">
        <button class="temperature-toggle__button toggle-celsius temperature-toggle__button--active"
          aria-pressed="true" type="button">
          °C
        </button>

        <button class="temperature-toggle__button" aria-pressed="false" type="button">
          °F
        </button>
      </div>
    </header>
  `;
};