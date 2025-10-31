import "./WeatherDetails.css";

function WeatherDetails({ weatherData }) {
  return (
    <footer className="weather-details">
      <p>Weather Details</p>
      <table>
        <tbody>
          <tr>
            <td className="weather__category">Clouds</td>
            <td className="value">{weatherData.clouds}%</td>
          </tr>
          <tr>
            <td className="weather__category">Humidity</td>
            <td className="value">{weatherData.humidity}%</td>
          </tr>
          <tr>
            <td className="weather__category">Visibility</td>
            <td className="value">{weatherData.visibility} m</td>
          </tr>
          <tr>
            <td className="weather__category">Pressure</td>
            <td className="value">{weatherData.pressure} hPa</td>
          </tr>
          <tr>
            <td className="weather__category">Wind speed</td>
            <td className="value">{weatherData.windSpeed}</td>
          </tr>
          <tr>
            <td className="weather__category">Sunrise</td>
            <td className="value">{weatherData.sunrise}</td>
          </tr>
          <tr>
            <td className="weather__category">Sunset</td>
            <td className="value">{weatherData.sunset}</td>
          </tr>
        </tbody>
      </table>
    </footer>
  );
}

export default WeatherDetails;
