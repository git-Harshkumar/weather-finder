async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const apiKey = "582bbc03a1ca445afba85e3210cf5013";

  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("weatherInfo").innerHTML = `<p>❌ ${data.message}</p>`;
    } else {
      const html = `
        <h2>📍 ${data.name}, ${data.sys.country}</h2>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>☁️ Condition: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      `;
      document.getElementById("weatherInfo").innerHTML = html;
    }
  } catch (err) {
    console.error("Error:", err);
    document.getElementById("weatherInfo").innerHTML = `<p>❌ Something went wrong.</p>`;
  }
}

async function getLocationWeatherViaIP(lat, lon) {
  const apiKey = "582bbc03a1ca445afba85e3210cf5013";
  const weatherInfo = document.getElementById("weatherInfo");



  try {
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    const weatherData = await weatherRes.json();

    if (weatherData.cod !== 200) {
      document.getElementById("weatherInfo").innerHTML = `<p>❌trghsthr ${weatherData.message}</p>`;
    } else {
      const html = `
        <h2>📍 ${weatherData.name}, ${weatherData.sys.country}</h2>
        <p>🌡️ Temperature: ${weatherData.main.temp}°C</p>
        <p>☁️ Condition: ${weatherData.weather[0].description}</p>
        <p>💧 Humidity: ${weatherData.main.humidity}%</p>
        <p>💨 Wind Speed: ${weatherData.wind.speed} m/s</p>
      `;
      document.getElementById("weatherInfo").innerHTML = html;
    }
  } catch (err) {
    console.error("Error:", err);
    document.getElementById("weatherInfo").innerHTML = `<p>❌ Something went wrong.</p>`;
  }
}
function getLocation() {
  //  const output = document.getElementById("output");

  //  if (!navigator.geolocation) {
  //    output.innerHTML = "Geolocation is not supported by your browser.";
  //    return;
  //  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      getLocationWeatherViaIP(lat, lon);
    });
}

