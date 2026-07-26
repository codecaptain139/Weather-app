import "./WeatherResult.css";

function WeatherResult({
    city,
    temperature,
    humidity,
    wind,
    condition
  }){
    return (
        <div className="weather-card">
            <h2>{city}</h2>

            <div className="weather-item">
                <span>Temperature</span>
                <span>{temperature}</span>
            </div>

            <div className="weather-item">
                <span>Humidity</span>
                <span>{humidity}</span>
            </div>

            <div className="weather-item">
                <span>Wind</span>
                <span>{wind}</span>
            </div>

            <div className="weather-item">
                <span>Condition</span>
                <span>{condition}</span>
            </div>
        </div>
    )
}

export default WeatherResult;