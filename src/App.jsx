import { useEffect, useState } from "react";
import { useBackgroundImage } from "./hooks/useBackgroundImage";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import WeatherDetails from "./components/WeatherDetails";
import EmptyState from "./components/EmptyState";
import { convertTemptoCelcius } from "./utils/temperature";
import {
  formatLocalTime,
  formatSunriseTime,
  formatSunsetTime,
} from "./utils/time";
import { convertSpeedtoKm } from "./utils/speed";
import "./App.css";

function App() {
  const [data, setData] = useState(
    JSON.parse(localStorage.getItem("weatherData")) || null
  );

  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  function getWeatherData() {
    if (!data) {
      return null;
    }

    return {
      temp: convertTemptoCelcius(data.main.temp),
      locName: data.name,
      country: data.sys.country,
      localDateTime: formatLocalTime(data.dt, data.timezone),
      weatherCondition: data.weather[0].main,
      weatherDescription: data.weather[0].description.toUpperCase(),
      weatherIcon: data.weather[0].icon,
      clouds: data.clouds.all,
      visibility: data.visibility,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: convertSpeedtoKm(data.wind.speed),
      sunrise: formatSunriseTime(data.sys.sunrise, data.timezone),
      sunset: formatSunsetTime(data.sys.sunset, data.timezone),
    };
  }

  const weatherData = getWeatherData();

  useBackgroundImage(weatherData);

  async function fetchData(event) {
    event.preventDefault();

    if (!searchQuery) {
      console.log("Enter location name");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchQuery}&appid=${apiKey}`
      );
      setData(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setSearchQuery("");
    }
  }

  useEffect(() => {
    if (data) {
      localStorage.setItem("weatherData", JSON.stringify(data));
      console.log(data);
    }
  }, [data]);

  return (
    <>
      <SearchBar
        loading={loading}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        fetchData={fetchData}
      />
      {!data ? (
        <EmptyState />
      ) : (
        <>
          <WeatherDisplay weatherData={weatherData} />
          <WeatherDetails weatherData={weatherData} />
        </>
      )}
    </>
  );
}

export default App;
