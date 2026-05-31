import { formatCityName, formatDate, convertTemperature, formatMainDate } from './utils/format.js';
import { icons, bg } from "./icons.js";

const event = new Date();
formatDate(event)

console.log(event);
const currentTime = event.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

const todayDate = formatMainDate(event)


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

    return ` 
                  <section class="current-weather" aria-labelledby="current-weather-heading">

                    <div class="current-weather__display-left">
                        <h2 id="current-weather-heading" class="visually-hidden">
                            Current weather
                        </h2>

                        <p class="current-weather__city">
                            ${formatCityName(city)}
                        </p>
                        <p class="current-weather__local-time">
                            ${todayDate} ${currentTime}
                        </p>
                    </div>

                    <div class="current-weather__display-right">
                        <div class="current-weather__summary">

                            <div class="current-weather__icon">
                                <span class="material-symbols-outlined" aria-hidden="true">
                                    <img class="current-weather__main-icon" src="${icons[conditions]}">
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
                                        <data class="temperature-range__value-min" value="${tempMin}">${convertTemperature(isCelsius, tempMin)}</data>
                                    </dd>
                                </div>

                                <div class="temperature-range__item">
                                    <dt class="temperature-range__label">
                                        High
                                    </dt>

                                    <dd class="temperature-range__value">
                                        <data class="temperature-range__value-max" value="${tempMax}">${convertTemperature(isCelsius, tempMax)}</data>
                                    </dd>
                                </div>

                            </dl>
                        </div>

                    </div>
                    </section>
`
}

