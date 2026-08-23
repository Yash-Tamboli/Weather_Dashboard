import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isCelsius, setIsCelsius] = useState(true);

  const modalRef = useRef(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setError(null);
    setWeatherData(null);
    setForecastData(null);

    try {
      const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

      const [currentResponse, forecastResponse] = await Promise.all([
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${searchQuery}&appid=${API_KEY}&units=metric`,
        ),
        fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${searchQuery}&appid=${API_KEY}&units=metric`,
        ),
      ]);

      if (!currentResponse.ok || !forecastResponse.ok) {
        throw new Error(
          "City not found. Please check your spelling and try again.",
        );
      }

      const current = await currentResponse.json();
      const forecast = await forecastResponse.json();

      setWeatherData(current);
      setForecastData(forecast);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getDailyForecasts = () => {
    if (!forecastData) return [];
    return forecastData.list.filter((item) => item.dt_txt.includes("12:00:00"));
  };

  // Helper function to format temperature based on toggle state
  const formatTemp = (tempInCelsius) => {
    if (isCelsius) {
      return `${Math.round(tempInCelsius)}°C`;
    }
    return `${Math.round((tempInCelsius * 9) / 5 + 32)}°F`;
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Weather Dashboard</h1>
        <p>Search real-time weather data by city name</p>
      </header>

      <form onSubmit={handleSearch} className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {isLoading && (
        <div className="status-message loading">Fetching weather data...</div>
      )}
      {error && <div className="status-message error">{error}</div>}

      {weatherData && (
        <div
          className="weather-card clickable"
          onClick={() => modalRef.current.showModal()}
        >
          <div className="click-indicator">Click for 5-Day Forecast</div>
          <h2>
            {weatherData.name}, {weatherData.sys.country}
          </h2>

          {/* Temperature Toggle Button */}
          <button
            className="unit-toggle-btn"
            onClick={(e) => {
              e.stopPropagation(); // Prevents the modal from opening
              setIsCelsius(!isCelsius);
            }}
          >
            Switch to {isCelsius ? "°F" : "°C"}
          </button>

          <div className="weather-info">
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
              alt={weatherData.weather[0].description}
              className="weather-icon"
            />
            {/* Using the formatTemp helper */}
            <h3 className="temperature">{formatTemp(weatherData.main.temp)}</h3>
            <p className="description">{weatherData.weather[0].description}</p>

            <div className="weather-details">
              <p>
                <span>Humidity:</span> {weatherData.main.humidity}%
              </p>
              <p>
                <span>Wind Speed:</span> {weatherData.wind.speed} m/s
              </p>
            </div>
          </div>
        </div>
      )}

      <dialog ref={modalRef} className="forecast-modal">
        <div className="modal-header">
          <h3>5-Day Forecast</h3>
          <button
            className="close-btn"
            onClick={() => modalRef.current.close()}
          >
            &times;
          </button>
        </div>

        <div className="forecast-grid">
          {getDailyForecasts().map((day, index) => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString("en-US", {
              weekday: "short",
            });

            return (
              <div key={index} className="forecast-day">
                <p className="day-name">{dayName}</p>
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                  alt={day.weather[0].description}
                />
                {/* Also applying the formatTemp helper to the forecast */}
                <p className="forecast-temp">{formatTemp(day.main.temp)}</p>
              </div>
            );
          })}
        </div>
      </dialog>
    </div>
  );
}

export default App;
