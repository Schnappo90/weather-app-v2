import { formatCityName, formatDate, convertTemperature } from './utils/format.js';


export function renderCurrentWeatherMain(data, isCelsius) {
    if(!data) return;
    const {
        city,
        currentTemp,
        date,
        conditions,
        tempMin,
        tempMax
    } = data;

    console.log("Rendering: ", data)
    console.log("Temp: ", )
    return ` 
    <div class="current-weather">
    <h2 id="current-weather-heading" class="visually-hidden">
                            Current weather
                        </h2>

                        <p class="current-weather__city">
                            ${formatCityName(city)}
                        </p>
                        <p class="current-weather__local-time">
                            ${formatDate(date)}
                        </p>
                    </div>

                    <div class="current-weather__display-right">
                        <div class="current-weather__summary">

                            <div class="current-weather__icon">
                                <span class="material-symbols-outlined" aria-hidden="true">
                                    <img class="current-weather__main-icon" src="./icons/icon-sunny.webp">
                                </span>
                            </div>

                            <p class="current-weather__condition">
                                ${conditions}
                            </p>

                        </div>

                        <div class="current-weather__temperature-group">

                            <data class="current-weather__temperature" value="22">
                                ${convertTemperature(isCelsius, currentTemp)}
                            </data>

                            <dl class="temperature-range">

                                <div class="temperature-range__item">
                                    <dt class="temperature-range__label">
                                        Low
                                    </dt>

                                    <dd class="temperature-range__value">
                                        <data class="temperature-range__value-min" value="8">${convertTemperature(isCelsius, tempMin)}</data>
                                    </dd>
                                </div>

                                <div class="temperature-range__item">
                                    <dt class="temperature-range__label">
                                        High
                                    </dt>

                                    <dd class="temperature-range__value">
                                        <data class="temperature-range__value-max" value="26">${convertTemperature(isCelsius, tempMax)}</data>
                                    </dd>
                                </div>

                            </dl>
                        </div>
                      </div>  
`
}