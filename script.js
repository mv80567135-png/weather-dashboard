async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const apiKey = "205449f9cb4d1f7dbae6ad7e92eae032";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data); 

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        document.getElementById("result").innerHTML =
            `🌍 City: ${data.name} <br>
             🌡 Temp: ${data.main.temp} °C <br>
             💧 Humidity: ${data.main.humidity}% <br>
             🌬 Wind: ${data.wind.speed} m/s`;

    } catch (error) {
        document.getElementById("result").innerHTML =
            "Error: " + error.message;
    }
}