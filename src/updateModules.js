import { renderCurrentWeatherMain } from './renderCurrentWeatherMain.js';
import { renderHourlyForecastList } from './renderHourlyForecast.js';
import { WeatherMetrics } from './renderWeatherMetrics.js';
import loadingIcon from './icons/icon-loading.svg';
import { renderDailyForecast } from './renderDailyForecast.js';
// import { renderForecast } from './forecastModule.js';

export const updateModules = (weatherData, isCelsius, index = 0) => {
  const mainContent = document.querySelector('.main-content');

  let content;
  if (!weatherData) {
    content = `  <section class="current-weather skeleton" aria-labelledby="current-weather-heading">

                    <img class="spin" src="${loadingIcon}" alt="">
                    <p>Loading</p>


                </section>`;
  } else {
    content = WeatherMetrics(weatherData, isCelsius);
  }
  if (!weatherData.days) {
    console.log('this object contains no days');
  }
  mainContent.innerHTML = `
      <div class="dashboard-left">
      ${weatherData ? renderCurrentWeatherMain(weatherData, isCelsius) : 'No data to display'} 
      ${content}
            <section class="weather-forecast">
                    <h3>Daily forecast</h3>
                    <ul class="daily-forecast-list">
                    </ul>
            </section>
      </div>
      <div class="dashboard-right">
        <section class="weather-hourly-forecast">
          <h3>Hourly forecast</h3>
          <ul class="weather-hourly-forecast-list">
          </ul>
        </section>
      </div>
  `;
  if (!weatherData.days) {
    console.log('Object to be passed: ', weatherData);
  } else {
    renderHourlyForecastList(weatherData.days[index].hours, isCelsius);
  }
  renderDailyForecast(weatherData.days, isCelsius);
};
