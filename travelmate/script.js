const WEATHER_API = "https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=";
const WEATHER_OPTIONS = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': '67fb1cb2edmsha12ed91193a153fp11fd9cjsna86080f98fc5',
    'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
  }
};

let map;

document.addEventListener("DOMContentLoaded", () => {
  map = L.map('map').setView([13.0827, 80.2707], 10);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);
  getWeather("Chennai");
});

// Fetch Weather and 7-Day Forecast
async function getWeather(city = null) {
  const cityName = city || document.getElementById("cityInput").value;

  try {
    const res = await fetch(`/api/weather/${cityName}`); // Call backend
    const data = await res.json();

    document.getElementById("city-name").innerText = cityName;
    document.getElementById("temp").innerText = `${data.temp}°C (Feels like ${data.feels_like}°C)`;
    document.getElementById("description").innerText =
      `Humidity: ${data.humidity}% | Wind: ${data.wind_speed} m/s`;

    const icon = document.getElementById("weather-icon");
    if (data.cloud_pct > 80) icon.src = "assets/animations/clouds.gif";
    else if (data.temp < 10) icon.src = "assets/animations/snow.gif";
    else if (data.temp > 35) icon.src = "assets/animations/thunder.gif";
    else if (data.wind_speed > 10) icon.src = "assets/animations/rain.gif";
    else icon.src = "assets/animations/sunny.gif";

    // Optional: 7-day forecast simulation
    const forecastContainer = document.getElementById("forecast");
    forecastContainer.innerHTML = "";
    const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    for (let i = 0; i < 7; i++) {
      const temp = (data.temp + (Math.random() * 4 - 2)).toFixed(1);
      forecastContainer.innerHTML += `
        <div class="forecast-day">
          <h4>${days[i]}</h4>
          <img src="${icon.src}" width="50">
          <p>${temp}°C</p>
        </div>
      `;
    }

  } catch(err) {
    console.error(err);
    alert("⚠️ Unable to fetch weather. Try again later.");
  }
}
