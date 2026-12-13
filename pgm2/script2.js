function showWeather() {
    const city = document.getElementById("city").value.trim();
    fetch("weather.json")
    .then(r => r.json())
    .then(d => {
        const key = Object.keys(d).find(c => c.toLowerCase() === city.toLowerCase());
        const w = d[key];
        document.getElementById("result").innerHTML = w
            ? `<h3>${key}</h3>${w.temp}°C<br>Humidity: ${w.humidity}%<br>Wind: ${w.wind} km/h`
            : "City not found!";
    })
    .catch(() => document.getElementById("result").textContent = "Error loading JSON!");
}
