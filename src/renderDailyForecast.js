import { renderForecast } from "./forecastModule.js";

export function renderDailyForecast(weatherData, isCelsius) {
  const list = document.querySelector('.daily-forecast-list');

//   console.log(list);

//   console.log("weather data object: ", weatherData)
  list.innerHTML = ``;

  const fragment = document.createDocumentFragment();

    for(let i = 0; i < 7; i++) {
        // console.log("render forecast test: ", weatherData[i])
            const item = renderForecast(isCelsius, weatherData[i], i);
            fragment.appendChild(item);
            // console.log(weatherData.days[i])
        
    }

    list.appendChild(fragment)
}