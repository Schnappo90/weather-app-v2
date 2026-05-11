import { formatMPH, formatPercentage, convertTemperature } from './utils/format.js';

export const WeatherMetrics = (data, isCelsius) => {
  const {
    humidity,
    windSpeed,
    feelsLike,
    precipProb,
  } = data;

  return `
    <ul class="weather-metrics__list">
      <li>
        <article class="metric-card metric-card--humidity">
          <h3>Humidity</h3>
          <p>${formatPercentage(humidity)}</p>
        </article>
      </li>

      <li>
        <article class="metric-card metric-card--wind">
          <h3>Wind Speed</h3>
          <p>${formatMPH(windSpeed)}</p>
        </article>
      </li>

      <li>
        <article class="metric-card metric-card--feels-like">
          <h3>Feels Like</h3>
          <p>${convertTemperature(isCelsius, feelsLike)}</p>
        </article>
      </li>

      <li>
        <article class="metric-card metric-card--precipitation">
          <h3>Precipitation</h3>
          <p>${formatPercentage(precipProb)}</p>
        </article>
      </li>
    </ul>
  `;
};