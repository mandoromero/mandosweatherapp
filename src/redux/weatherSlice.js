import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Async thunk to fetch weather data
export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (city, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=1&aqi=no`
      );

      const data = await res.json();

      console.log("WEATHER APPI RESPONSE:", data);

      if (!res.ok || data.error) {
        throw new Error(data?.error?.message || "Failed to fetch weather");
      }

      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  city: "",
  temperature: null,
  feelsLike: null,
  humidity: null,
  condition: "",
  icon: "",
  windMph: null,
  gustMph: null,
  windDir: "",
  sunrise: "",
  sunset: "",
  moonPhase: "",
  moonIllumination: null,
  status: "idle", // "idle" | "loading" | "succeeded" | "failed"
  error: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    clearWeather: () => initialState, // optional: reset state
  },
  extraReducers: (builder) => {
    builder
      // Loading state
      .addCase(fetchWeather.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      // Successful fetch
      .addCase(fetchWeather.fulfilled, (state, action) => {
       
        console.log("FULLFILLED PAYLOAD:", action.payload);
       
        const payload = action.payload || {};

        // Safely extract current data
        const current = payload.current || {};
        const condition = current.condition || {};

        // Safely extract forecast + astro
        const forecast = payload.forecast || {};
        const forecastDay = forecast.forecastday?.[0] || {};
        const astro = forecastDay.astro || {};

        // Populate state
        state.city = payload.location?.name || "";
        state.temperature = current.temp_f ?? null;
        state.feelsLike = current.feelslike_f ?? null;
        state.humidity = current.humidity ?? null;
        state.condition = condition.text || "";
        state.icon = condition.icon || "";
        state.windMph = current.wind_mph ?? null;
        state.gustMph = current.gust_mph ?? null;
        state.windDir = current.wind_dir || "";

        state.sunrise = astro.sunrise || "";
        state.sunset = astro.sunset || "";
        state.moonPhase = astro.moon_phase || "";
        state.moonIllumination = astro.moon_illumination ?? null;

        state.status = "succeeded";
      })

      // Failed fetch
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
