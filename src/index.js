import './style.css';
import { processWeatherData } from './utils/weatherUtils.js';
import { renderWeather } from './renderUI.js';
import { renderForecast } from './forecastModule.js';
import { renderHourlyForecast } from './hourlyModule.js';
import { getCurrentTimeStamp } from './utils/format.js';
import { isBefore } from 'date-fns';
import { formatTime } from './utils/format.js';
import loading from './icons/icon-loading.svg';
import { rawMockData } from '../public/mockData.js';
import { renderHero } from './renderHero.js';
import { WeatherMetrics } from './renderWeatherMetrics.js';
import { renderHomePage } from './renderHomePage.js';
import { updateModules } from './updateModules.js';
import { renderErrorPage } from './renderNotFound.js';
import { skeleton } from './skeleton.js';

// renderHomePage();

const IS_DEV = false;
let isCelsius = true;
let currentWeatherData = null;
let city;
let selectedDay;

const getData = async (city) => {
  try {
    if (IS_DEV) {
      return processWeatherData(rawMockData);
    }

    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=N9V6Y68ZMC9FN5A59E2FJ2HJ9`
    );

    if (!response.ok) {
      throw new Error('Cannot find location');
    }

    const data = await response.json();

    return processWeatherData(data);
  } catch (error) {
    console.log('Caught error:', error.message);

    if (error.message === 'Cannot find location') {
      console.log('Caught error:', error.message);
      return null;
    }
  }
};

function removeSkeleton() {
  const cards = document.querySelectorAll('.skeleton');
  const items = document.querySelectorAll('.weather-forecast-list li');

  cards.forEach((item) => {
    item.classList.remove('skeleton');
  });

  items.forEach((item) => {
    item.classList.remove('skeleton');
  });
}

function addSkeleton() {
  const currentWeatherSection = document.querySelector('.current-weather');
  const items = document.querySelectorAll('.weather-metrics__item');
  const cards = document.querySelectorAll('.weather-forecast-list li');

  items.forEach((item) => item.classList.add('skeleton'));
  cards.forEach((item) => item.classList.add('skeleton'));
  currentWeatherSection.classList.add('skeleton');

  currentWeatherSection.innerHTML = `
    <img class="spin" src="${loading}" alt="">
    <p>Loading</p>
  `;
}

const form = document.querySelector('form');
const userCityInput = document.querySelector('input');
const forecastSection = document.querySelector('.weather-forecast-list');
const hourlyForecastSection = document.querySelector(
  '.weather-hourly-forecast-list'
);
const mainSection = document.querySelector('.main-content')

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (userCityInput.value.trim() === '') return;
  city = userCityInput.value.trim();

  let skeletonTimer = setTimeout(() => {
    mainSection.append(skeleton())
  }, 500);

  currentWeatherData = await getData(city);

  clearTimeout(skeletonTimer); // cancel skeleton if data arrived in time
  removeSkeleton();
  updateModules(currentWeatherData, isCelsius);
  form.reset();

  // =================== TESTING =========================

  //  =================== TESTING =========================

  //   currentWeatherData.days.forEach((day, index) => {
  //     if (index >= 7) return;
  //     forecastSection.append(renderForecast(isCelsius, day, index));
  //   });

  //   console.log("Current weather data: ", currentWeatherData);

  //   const startOfCurrentHour = new Date();
  //   startOfCurrentHour.setMinutes(0, 0, 0);

  //   currentWeatherData.days[0].hours.forEach((hour, index) => {
  //     const hourDate = new Date(hour.datetimeEpoch * 1000);

  //     if (isBefore(hourDate, startOfCurrentHour)) return;
  //     hourlyForecastSection.append(renderHourlyForecast(isCelsius, hour, index));
  //     // console.log(currentWeatherData)
  //   });

  //   if (hourlyForecastSection.childElementCount < 9) {
  //     const p = document.createElement('p');
  //     p.textContent = 'See more weather for tomorrow';
  //     p.classList.add('last-list-item');

  //     hourlyForecastSection.append(p);
  //   }
  // });

  // hourlyForecastSection.addEventListener('click', (e) => {
  //   const target = e.target.closest('.last-list-item');
  //   if (!target) return;

  //   const selectedIndex = 1;
  //   const day = currentWeatherData.days[selectedIndex];

  //   // console.log("current weather: ", currentWeatherData)
  //   // console.log("Selected weather: ", day)

  //   selectedDay = {
  //     city: currentWeatherData.city,
  //     currentTemp: day.temp,
  //     date: day.datetime,
  //     hours: day.hours,
  //     humidity: day.humidity,
  //     windSpeed: day.windspeed,
  //     feelsLike: day.feelslike,
  //     conditions: day.conditions,
  //     precipProb: day.precipprob,
  //     tempMin: day.tempmin,
  //     tempMax: day.tempmax,
  //     timezone: currentWeatherData.timezone,
  //   };

  //   renderWeather(selectedDay,isCelsius)

  // const startOfCurrentHour = new Date();
  //   startOfCurrentHour.setMinutes(0, 0, 0);

  //     currentWeatherData.days[1].hours.forEach((hour, index) => {
  //     const hourDate = new Date(hour.datetimeEpoch * 1000);

  //     if (isBefore(hourDate, startOfCurrentHour)) return;
  //     hourlyForecastSection.append(renderHourlyForecast(isCelsius, hour, index));
  //     // console.log(currentWeatherData)
  //   });

  //   console.log(currentWeatherData.days[1]);
  //   //Render tomorrow's data
  // });
  // // console.log(formatCityName("london"))

  // // getData("London");

  // const toggleBtnContainer = document.querySelector('.temperature-toggle');

  // toggleBtnContainer.addEventListener('click', async (e) => {
  //   const button = e.target.closest('button');

  //   if (!button || !currentWeatherData) return;
  //   if (button.classList.contains('toggle-celsius')) {
  //     isCelsius = true;
  //   } else {
  //     isCelsius = false;
  //   }

  //   renderWeather(currentWeatherData, isCelsius);
  //   forecastSection.innerHTML = '';
  //   currentWeatherData.days.forEach((day, index) => {
  //     forecastSection.append(renderForecast(isCelsius, day, index));
  //   });
  // });

  // // const forecastList = document.querySelector('weather-forecast-list');
  // const forecastList = document.querySelector('.weather-forecast-list');

  // forecastList.addEventListener('click', (e) => {
  //   const listItem = e.target.closest('li');

  //   if (!listItem || !currentWeatherData) return;

  //   const selectedIndex = listItem.dataset.day;
  //   const day = currentWeatherData.days[selectedIndex];

  //   // console.log("current weather: ", currentWeatherData)
  //   // console.log("Selected weather: ", day)

  //   selectedDay = {
  //     city: currentWeatherData.city,
  //     currentTemp: day.temp,
  //     date: day.datetime,
  //     hours: day.hours,
  //     humidity: day.humidity,
  //     windSpeed: day.windspeed,
  //     feelsLike: day.feelslike,
  //     conditions: day.conditions,
  //     precipProb: day.precipprob,
  //     tempMin: day.tempmin,
  //     tempMax: day.tempmax,
  //     timezone: currentWeatherData.timezone,
  //   };

  //   renderWeather(selectedDay, isCelsius);

  //     console.log("test: ", selectedDay)

  //   // console.log(selectedDay)
  //   // console.log(selectedDay.hours)

  //   weatherMetricsSection.innerHTML = WeatherMetrics(selectedDay, isCelsius)

  //   hourlyForecastSection.innerHTML = '';
  //   const now = new Date();

  //   selectedDay.hours.forEach((hour, index) => {
  //     const hourDate = new Date(hour.datetimeEpoch * 1000) - 3600;

  //     if (isBefore(hourDate, now)) return;

  //     hourlyForecastSection.append(renderHourlyForecast(isCelsius, hour, index));
  //   });
});
