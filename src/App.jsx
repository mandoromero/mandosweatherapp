import { useState } from 'react'
import Navbar from "./components/Navbar/Navbar";
import QuickWeather from "./components/QuickWeather/QuickWeather";
import WeatherSummary from "./components/WeatherSummary/WeatherSummary";

function App() {

  return (
    <>
      <Navbar />
      <QuickWeather />
      <WeatherSummary />
    </>
  )
}

export default App
