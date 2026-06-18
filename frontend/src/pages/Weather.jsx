import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "b75189feed563dbe639cfe49366c4efe";

  const getWeather = async () => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(res.data);
    } catch (err) {
  console.log("ERROR:", err.response?.data);
  alert(
    err.response?.data?.message ||
    "Something went wrong"
  );
}
  };

  return (
    <div className="weather-page">

      <div className="weather-container">

        <h1>🌦 Weather App</h1>

        <div className="weather-search">

          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
          />

          <button onClick={getWeather}>
            Search
          </button>

        </div>

        {weather && (

          <div className="weather-card">

            <h2>{weather.name}</h2>

            <h3>
              🌡 {weather.main.temp}°C
            </h3>

            <p>
              ☁ {weather.weather[0].main}
            </p>

            <p>
              💨 Wind:
              {weather.wind.speed} m/s
            </p>

            <p>
              💧 Humidity:
              {weather.main.humidity}%
            </p>

            <p>
              🌍 Country:
              {weather.sys.country}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Weather;