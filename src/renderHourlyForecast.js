import { renderHourlyForecast } from './hourlyModule.js';

export function renderHourlyForecastList(hours, isCelsius) {
  const list = document.querySelector('.weather-hourly-forecast-list');

  // clear old content
  list.innerHTML = '';

  const fragment = document.createDocumentFragment();

  hours.forEach((hour, index) => {
    const now = Date.now();

    if (hour.datetimeEpoch * 1000 < now) return;

    const item = renderHourlyForecast(isCelsius, hour, index);
    fragment.appendChild(item);
  });

  list.appendChild(fragment);
}