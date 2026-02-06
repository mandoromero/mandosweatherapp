import { useState } from 'react'
import Navbar from "./components/Navbar/Navbar";
import QuickWeather from "./components/QuickWeather/QuickWeather";
import SunMoon from "./components/SunMoon/SunMoon";
import WeatherSummary from "./components/WeatherSummary/WeatherSummary";

function App() {

  return (
    <>
      <Navbar />
      <QuickWeather />
      <SunMoon />
      <WeatherSummary />
    </>
  )
}

export default App
