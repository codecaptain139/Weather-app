function WeatherResult({
    city,
    temperature,
    humidity,
    wind,
    condition
  }){
    return (
        <div>
            <h2>{city}</h2>

             <p>🌡️ Temperature: {temperature}</p>
             <p>💧 Humidity: {humidity}</p>
             <p>💨 Wind: {wind}</p>
             <p>☁️ Condition: {condition}</p>
        </div>
    )
}

export default WeatherResult;