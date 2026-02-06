import { useSelector } from "react-redux";
import "./SunMoon.css"

export default function SunMoon() {
    const  { sunrise, sunset, moonPhase, status } = useSelector(
        (state) => state.weather
    );

    if (status !== "succeeded") return null;

    return (
        <div className="sun-moon-container">
            <div className="sun-rise-container">
                <p className="sun-rise-p">Sunrise</p>
                <p className="sun-rise">{sunrise}</p>
            </div>
            <div className="sun-set-container">
                <p className="sun-set-p">Sunset</p>
                <p className="sun-set">{sunset}</p>
            </div>
            <div className="moon-phase-container">
                <p className="moon-phase-p">Moon Phase</p>
                <p className="moon-phase">{moonPhase}</p>
            </div>
            <div
                className={`moon-icon ${
                    moonPhase
                        ? moonPhase.toLowerCase().replace(/\s+/g, "-")
                        : ""
                    }`}
            >        
            </div>

        </div>
    );
}