import { useDispatch } from "react-redux";
import { useState } from "react";
import { fetchWeather } from "../../redux/weatherSlice";
import "../Navbar/Navbar.css";

export default function Navbar() {
    const dispatch = useDispatch();
    const [city, setCity] = useState("");

    const handleGetWeather = () => {
        if (!city) return;
        dispatch(fetchWeather(city));
    }

    return (
        <nav>
            <h1>Mando's Weather App</h1>
            <div className="get-weather-container">
                <p className="get-weather">Get Weather for: </p>
                <select 
                    className="select-location"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                >
                    <option value="" className="location">Select City</option>
                    <option value="Los Angeles" className="location">Los Angeles</option> 
                    <option value="San Diego" className="location">San Diego</option> 
                    <option value="Apple Valley" className="location">Apple Valley</option>
                    <option value="Las Vegas" className="location">Las Vegas</option>
                </select>
                <button 
                    className="get-weather-btn" 
                    onClick={handleGetWeather}
                    disabled={status === "loading"}
                >
                    Get Weather
                </button>
            </div>
        </nav>
    )
}