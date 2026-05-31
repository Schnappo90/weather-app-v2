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
  const items = document.querySelectorAll('.daily-forecast-list li');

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
  const cards = document.querySelectorAll('.daily-forecast-list li');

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
const forecastSection = document.querySelector('.daily-forecast-list');
const hourlyForecastSection = document.querySelector(
  '.weather-hourly-forecast-list'
);
const mainSection = document.querySelector('.main-content');
const weatherMetricsSection = document.querySelector('.weather-metrics');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (userCityInput.value.trim() === '') return;
  city = userCityInput.value.trim();

  let skeletonTimer = setTimeout(() => {
    mainSection.innerHTML = skeleton();
  }, 500);

  currentWeatherData = await getData(city);

  clearTimeout(skeletonTimer); 
  removeSkeleton();
  updateModules(currentWeatherData, isCelsius);
  form.reset();
}); // <--- THE FORM SUBMIT ENDS HERE NOW!


// =========================================================
// EVENT LISTENER 2: Temperature Toggle (Independent)
// =========================================================
const toggleBtnContainer = document.querySelector('.temperature-toggle');

toggleBtnContainer.addEventListener('click', async (e) => {
  const button = e.target.closest('button');

  if (!button || !currentWeatherData) return; // Safeguard if no data is loaded yet
  if (button.classList.contains('toggle-celsius')) {
    isCelsius = true;
  } else {
    isCelsius = false;
  }

  updateModules(currentWeatherData, isCelsius);
});


// =========================================================
// EVENT LISTENER 3: Forecast List Click (Independent)
// =========================================================
// Change the listener to target 'mainSection' instead of 'forecastList'
mainSection.addEventListener('click', (e) => {
  // Check if the click happened on or inside a forecast card <li>
  // by searching for it inside the specific wrapper class
  const listItem = e.target.closest('.daily-forecast-list li');

  // If the user clicked somewhere else in the main section, or data isn't loaded yet, get out
  if (!listItem || !currentWeatherData) return;

  // From here down, your exact logic remains perfectly intact!
  const selectedIndex = listItem.dataset.day;
  const day = currentWeatherData.days[selectedIndex];

  selectedDay = {
    city: currentWeatherData.city,
    currentTemp: day.temp,
    date: day.datetime,
    hours: day.hours,
    days: currentWeatherData.days,
    humidity: day.humidity,
    windSpeed: day.windspeed,
    feelsLike: day.feelslike,
    conditions: day.conditions,
    precipProb: day.precipprob,
    tempMin: day.tempmin,
    tempMax: day.tempmax,
    timezone: currentWeatherData.timezone,
  };

  console.log("Selected Day Obj: ", selectedDay);
  updateModules(selectedDay, isCelsius, selectedIndex);
});