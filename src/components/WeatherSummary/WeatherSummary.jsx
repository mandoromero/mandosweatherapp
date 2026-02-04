import { useSelector } from "react-redux";
import "../WeatherSummary/WeatherSummary.css";

export default function WeatherSummary() {
  const {
    temperature,
    feelsLike,
    humidity,
    windMph,
    gustMph,
    windDir,
    status,
    error,
  } = useSelector((state) => state.weather);

  if (status === "loading") return null;

  if (status === "failed") {
    return <p style={{ textAlign: "center" }}>{error}</p>;
  }

  if (temperature === null) return null;

  return (
    <div className="weather-summary-container">
      <div className="temp-humidity">
        <div className="temp">
          <p className="current-temp-p">Current Temperature</p>
          <div className="temp-container">
            <p className="current-temp">{Math.round(temperature)}</p>
            <p className="current-degree">°F</p>
          </div>
        </div>

        <div className="feels-like">
          <p className="feels-like-p">Feels Like</p>
          <div className="feels-like-container">
            <p className="feels-like-temp">{Math.round(feelsLike)}</p>
            <p className="feels-like-degree">°F</p>
          </div>
        </div>

        <div className="humidity">
          <p className="humidity-p">Humidity</p>
          <p className="humidity-percentage">{humidity}%</p>
        </div>
      </div>

      <div className="wind-speed-direction">
        <div className="wind-speed-container">
          <p className="wind-speed">Wind Speed</p>
          <p className="wind-mph">{windMph} mph</p>
        </div>

        <div className="gust-container">
          <p className="gust">Wind Gusts</p>
          <p className="gust-mph">{gustMph} mph</p>
        </div>

        <div className="wind-direction-container">
          <p className="wind-direction">Wind Direction</p>
          <p className="direction">{windDir}</p>
        </div>
      </div>
    </div>
  );
}
