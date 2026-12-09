const weatherForm = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const statusMsg = document.getElementById('statusMsg');
const weatherCard = document.getElementById('weatherCard');

const cityNameEl = document.getElementById('cityName');
const temperatureEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');

function describeWeatherCode(code) {
  if (code === 0) return 'Clear sky';
  if ([1, 2, 3].includes(code)) return 'Partly cloudy / Cloudy';
  if ([45, 48].includes(code)) return 'Foggy';
  if ([51, 53, 55, 61, 63, 65].includes(code)) return 'Rain';
  if ([71, 73, 75].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Variable weather';
}

async function fetchWeather(city) {
  statusMsg.textContent = 'Loading weather...';
  weatherCard.classList.add('hidden');

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error('Failed to reach location service.');

    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      statusMsg.textContent = `City "${city}" not found. Try another name.`;
      return;
    }

    const place = geoData.results[0];
    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

    const weatherRes = await fetch(weatherUrl);
    if (!weatherRes.ok) throw new Error('Failed to load weather data.');

    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    cityNameEl.textContent = `${place.name}, ${place.country || ''}`.trim();
    temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
    conditionEl.textContent = describeWeatherCode(current.weather_code);
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windEl.textContent = `${Math.round(current.wind_speed_10m)} km/h`;

    statusMsg.textContent = '';
    weatherCard.classList.remove('hidden');
  } catch (err) {
    statusMsg.textContent = err.message || 'Something went wrong.';
  }
}

weatherForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});