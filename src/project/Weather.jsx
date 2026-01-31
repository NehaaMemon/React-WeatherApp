import { useState } from "react";


export const Weather = () => {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const handleButton = async (e) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const api = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const res = await api.json();

      if (res.cod !== 200) {
        setError("City Not Found!");
        setWeatherData(null);
      } else {
        setWeatherData(res);
        setCity("");
      }
    } catch (err) {
      setError("Network Error!");
    } finally {
      setLoading(false);
    }
  };

  // Weather condition ke hisaab se background class select karna
  const getBgClass = () => {
    if (!weatherData) return "default-bg";
    const main = weatherData.weather[0].main.toLowerCase();
    if (main.includes("cloud")) return "cloudy-bg";
    if (main.includes("rain")) return "rainy-bg";
    if (main.includes("clear")) return "sunny-bg";
    return "default-bg";
  };

  return (
    <div className={`app-wrapper ${getBgClass()}`}>
      {/* Animated Clouds Background */}
      <div className="cloud-container">
        <div className="cloud cloud-1"></div>
        <div className="cloud cloud-2"></div>
        <div className="cloud cloud-3"></div>
        <div className="cloud cloud-4"></div>
      </div>

      <div className="weather-card">
        <h1 className="brand">SkyCast</h1>

        <form className="search-form" onSubmit={handleButton}>
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">
            {loading ? <div className="spinner"></div> : "Find"}
          </button>
        </form>

        {error && <div className="error-badge">{error}</div>}

        {weatherData && (
          <div className="weather-content fade-in">
            <div className="city-name">
              {weatherData.name}, {weatherData.sys.country}
            </div>

            <div className="temp-display">
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
                alt="weather-icon"
              />
              <div className="degree">
                {Math.round(weatherData.main.temp)}<span>°C</span>
              </div>
            </div>

            <p className="status text-capitalize">
                {weatherData.weather[0].description}
            </p>

            <div className="stats-row">
              <div className="stat-box">
                <p>Humidity</p>
                <span>{weatherData.main.humidity}%</span>
              </div>
              <div className="stat-box">
                <p>Wind</p>
                <span>{weatherData.wind.speed} m/s</span>
              </div>
              <div className="stat-box">
                <p>Feels Like</p>
                <span>{Math.round(weatherData.main.feels_like)}°C</span>
              </div>
            </div>
          </div>
        )}

        {!weatherData && !loading && (
          <p className="welcome-text">Explore the world's weather</p>
        )}
      </div>
    </div>
  );
};
