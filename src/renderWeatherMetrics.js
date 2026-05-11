import { formatMPH, formatPercentage, convertTemperature } from './utils/format.js';

export const WeatherMetrics = (data, isCelsius) => {
  if (!data) {
    return `<p class="error-message">Weather data is currently unavailable.</p>`;
  }

  const {
    humidity,
    windSpeed,
    feelsLike,
    precipProb,
  } = data;

  return `
    <section class="weather-metrics" aria-labelledby="weather-metrics-heading">
      <h2 id="weather-metrics-heading" class="visually-hidden">
        Weather details
      </h2>

      <ul class="weather-metrics__list">

        <li class="weather-metrics__item">
          <article class="metric-card metric-card--humidity">
            <h3 class="metric-card__title">Humidity</h3>
            <p class="metric-card__value">
              ${formatPercentage(humidity)}
            </p>
          </article>
        </li>

        <li class="weather-metrics__item">
          <article class="metric-card metric-card--wind">
            <h3 class="metric-card__title">Wind Speed</h3>
            <p class="metric-card__value">
              ${formatMPH(windSpeed)}
            </p>
          </article>
        </li>

        <li class="weather-metrics__item">
          <article class="metric-card metric-card--feels-like">
            <h3 class="metric-card__title">Feels Like</h3>
            <p class="metric-card__value">
              ${convertTemperature(isCelsius, feelsLike)}
            </p>
          </article>
        </li>

        <li class="weather-metrics__item">
          <article class="metric-card metric-card--precipitation">
            <h3 class="metric-card__title">Precipitation</h3>
            <p class="metric-card__value">
              ${formatPercentage(precipProb)}
            </p>
          </article>
        </li>

      </ul>
    </section>
  `;
};