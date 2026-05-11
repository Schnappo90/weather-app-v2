import {
  formatCityName,
  formatMPH,
  formatPercentage,
  convertTemperature,
} from './utils/format.js';
import { animatedIcons, bg } from './icons.js';
import { formatMainDate } from './utils/format.js';
import { isToday } from 'date-fns';
import { format } from 'date-fns';

export const renderWeather = (
  {
    city,
    currentTemp,
    date,
    humidity,
    windSpeed,
    feelsLike,
    conditions,
    precipProb,
    tempMin,
    tempMax,
  },
  isCelsius
) => {
  const section = document.querySelector('.current-weather');

  section.innerHTML = `
    <div class="current-weather__display-left">
      <h2 id="current-weather-heading" class="visually-hidden">Current weather</h2>
      <p class="current-weather__city">${formatCityName(city)}</p>
      <p class="current-weather__local-time">${formatMainDate(date)}</p>
    </div>

    <div class="current-weather__display-right">
      <div class="current-weather__summary">
        <div class="current-weather__icon">
          <span class="material-symbols-outlined" aria-hidden="true">
            <img class="current-weather__main-icon" src="${animatedIcons[conditions]}">
          </span>
        </div>
        <p class="current-weather__condition">${conditions}</p>
      </div>

      <div class="current-weather__temperature-group">
        <data class="current-weather__temperature" value="${currentTemp}">
          ${convertTemperature(isCelsius, currentTemp)}
        </data>

        <dl class="temperature-range">
                  <div class="temperature-range__item">
            <dt class="temperature-range__label">High</dt>
            <dd class="temperature-range__value">
              <data class="temperature-range__value-max" value="${tempMax}">${convertTemperature(isCelsius, tempMax)}</data>
            </dd>
          </div>
          <div class="temperature-range__item">
            <dt class="temperature-range__label">Low</dt>
            <dd class="temperature-range__value">
              <data class="temperature-range__value-min" value="${tempMin}">${convertTemperature(isCelsius, tempMin)}</data>
            </dd>
          </div>

        </dl>
      </div>
    </div>
  `;

  section.style.backgroundImage = `url(${bg[conditions]})`;

  document.querySelector(
    '.metric-card--humidity .metric-card__value'
  ).textContent = formatPercentage(humidity);
  document.querySelector('.metric-card--wind .metric-card__value').textContent =
    formatMPH(windSpeed);
  document.querySelector(
    '.metric-card--feels-like .metric-card__value'
  ).textContent = convertTemperature(isCelsius, feelsLike);
  document.querySelector(
    '.metric-card--precipitation .metric-card__value'
  ).textContent = formatPercentage(precipProb);

};

