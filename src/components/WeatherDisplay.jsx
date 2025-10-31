import "./WeatherDisplay.css";

function WeatherDisplay({ weatherData }) {
  return (
    <main>
      <div className="location__name__time">
        <h2 className="name">
          {weatherData.locName}, {weatherData.country}
        </h2>
        <p className="time">{weatherData.localDateTime}</p>
      </div>
      <h1 className="location__temp">
        {weatherData.temp}
        <span>&deg;</span>
      </h1>
      <div className="location__description">
        <p>{weatherData.weatherDescription}</p>
        <img
          src={`https://openweathermap.org/img/wn/${weatherData.weatherIcon}.png`}
          alt="weather icon"
        />
      </div>
    </main>
  );
}

export default WeatherDisplay;
