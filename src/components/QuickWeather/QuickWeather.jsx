import { useSelector } from "react-redux";
import "../QuickWeather/QuickWeather.css";

export default function QuickWeather() {
    const { temperature, condition, icon, status, error } = useSelector(
        (state) => state.weather
    );

    if (status === "failed") {
        return <p style={{ textAlign: "center" }}> {error}</p>;
    }

    if (temperature === null) return null;

    return (
        <div className="quick-weather-container">
            <div className="temperature-container">
                <p className="temperature">{Math.round(temperature)}</p>
                <p className="degrees">°F</p>
            </div>
            <div className="forecast-container">
                <div className="forecast">
                    <p className="forecast-p">{condition}</p>
                </div>
                <div 
                    className="icon"
                    style={{
                        backgroundImage: `url(${icon})`
                    }}
                />
            </div>
        </div>
    )
}