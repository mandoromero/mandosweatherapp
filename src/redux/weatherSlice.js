import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// async thunk
export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (city) => {
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
    );

    if (!res.ok) {
      throw new Error("Failed to fetch weather");
    }

    return res.json();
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
  status: "idle",
  error: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        const data = action.payload;

        state.city = data.location.name;
        state.temperature = data.current.temp_f;
        state.feelsLike = data.current.feelslike_f;
        state.humidity = data.current.humidity;
        state.condition = data.current.condition.text;
        state.icon = data.current.condition.icon;
        state.windMph = data.current.wind_mph;
        state.gustMph = data.current.gust_mph;
        state.windDir = data.current.wind_dir;
        state.status = "succeeded";
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

console.log("API KEY:", import.meta.env.VITE_WEATHER_API_KEY);


export default weatherSlice.reducer;
