function WeatherResult({
    city,
    temperature,
    humidity,
    wind,
    condition
  }){
    return (
        <div>
            <p>City: {city}</p>
            <p>Temperature: {temperature}</p>
            <p>Humidity: {humidity}</p>
            <p>Wind: {wind}</p>
            <p>Condition: {condition}</p>
        </div>
    )
}

export default WeatherResult;