import React, { useState } from "react";
import './App.css';

function App() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const API_KEY = "b1b15e88fa797225412429c1c50c122a1";
  const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const response = await fetch(
        `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather({
        city: data.name,
        temperature: data.main.temp,
        humidity: data.main.humidity,
        min_temp: data.main.temp_min,
        max_temp: data.main.temp_max,
        description: data.weather[0].description,
        date: selectedDate || new Date().toLocaleDateString()
      });
    } catch (err) {
      console.error("API Error:", err);
      setError(`Failed to fetch weather data: ${err.message}`);
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          max={new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.city}</h2>
          {selectedDate && <p>Date: {weather.date}</p>}
          <p>Temperature: {weather.temperature} °C</p>
          <p>Humidity: {weather.humidity}%</p>
          <p>Min Temp: {weather.min_temp} °C</p>
          <p>Max Temp: {weather.max_temp} °C</p>
          <p>Condition: {weather.description}</p>
        </div>
      )}
    </div>
  );
}
export default App;
