import { renderHeader } from './renderHeader.js';
import { renderHero } from './renderHero.js';
import { renderCurrentWeatherMain } from './renderCurrentWeatherMain.js'
import { renderHourlyForecastList } from './renderHourlyForecast.js';
import { WeatherMetrics } from './renderWeatherMetrics.js'
import loadingIcon from './icons/icon-loading.svg';
// import { renderForecast } from './forecastModule.js';


export const renderHomePage = (weatherData, isCelsius, index = 0) => {
  const app = document.querySelector('.app');
  app.innerHTML = "";
  let content;
  if(!weatherData) {

    content = `  <section class="current-weather skeleton" aria-labelledby="current-weather-heading">

                    <img class="spin" src="${loadingIcon}" alt="">
                    <p>Loading</p>


                </section>`
  } else {
 content = WeatherMetrics(weatherData, isCelsius);
  }

  app.innerHTML = `
    ${renderHeader()}
    ${renderHero()}
    <main class="main-content">
      <div class="dashboard-left">
      ${weatherData ? renderCurrentWeatherMain(weatherData, isCelsius) : "No data to display"}  
      ${content}
      </div>
      <div class="dashboard-right">
        <section class="weather-hourly-forecast">
          <h3>Hourly forecast</h3>
          <ul class="weather-hourly-forecast-list">
          </ul>
        </section>
      </div>
    </main>
  `;
  if(weatherData) {
    renderHourlyForecastList(weatherData.days[index].hours)
}
console.log(weatherData)
};

