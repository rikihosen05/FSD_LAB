function showWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (!city) return result.textContent = "Enter city!";

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)
    .then(r => r.json())
    .then(d => {
        if (!d.results) throw Error("City not found!");
        const {latitude, longitude, name} = d.results[0];

        return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`)
        .then(r => r.json()).then(w => ({name, ...w.current}));
    })
    .then(w => result.innerHTML = `<h3>${w.name}</h3>${w.temperature_2m}°C<br>Humidity: ${w.relative_humidity_2m}%<br>Wind: ${w.wind_speed_10m} km/h`)
    .catch(e => result.textContent = e.message);
}
