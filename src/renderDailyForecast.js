import { renderForecast, renderBlankCard } from "./forecastModule.js";

export function renderDailyForecast(weatherData, isCelsius) {
  const list = document.querySelector('.weather-forecast-list');

//   console.log(list);

//   console.log(weatherData)
  list.innerHTML = ``;

  const fragment = document.createDocumentFragment();

    for(let i = 0; i < 7; i++) {
        if(!weatherData) {
            console.log(weatherData)
            const item = renderBlankCard();
            fragment.append(item)
        } else {
            const item = renderForecast(isCelsius, weatherData[i]);
            fragment.appendChild(item);
            // console.log(weatherData.days[i])
        }
    }

    list.appendChild(fragment)
}