// Change Theme
function changeTheme() {
    const theme = document.getElementById("themeToggle").value;
    document.body.className = theme;
}

// Search Weather
async function searchWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) return alert("Enter a magical city name!");

    try {
        document.getElementById("weatherCard").style.display = "block";

        // Fetch current weather
        let res = await fetch(`/weather?city=${encodeURIComponent(city)}`);
        let data = await res.json();

        if (data.cod != 200) {
            alert("❌ City not found in the magical realm.");
            document.getElementById("weatherCard").style.display = "none";
            return;
        }

        document.getElementById("location").innerText = `${data.name}, ${data.sys.country}`;
        document.getElementById("temperature").innerText = `🌡️ ${data.main.temp.toFixed(1)}°C`;
        document.getElementById("description").innerText = data.weather[0].description;

        // Fetch forecast
        let f = await fetch(`/forecast?city=${encodeURIComponent(city)}`);
        let forecast = await f.json();

        const forecastDiv = document.getElementById("forecast");
        forecastDiv.innerHTML = "";

        forecast.list.forEach((item, index) => {
            if (index % 8 === 0) {
                forecastDiv.innerHTML += `
                    <div>
                        <h3>${item.dt_txt.split(" ")[0]}</h3>
                        <p>🌡️ ${item.main.temp.toFixed(1)}°C</p>
                        <p>${item.weather[0].description}</p>
                    </div>
                `;
            }
        });
    } catch (error) {
        alert("❌ Magical connection failed. Please try again.");
        console.error(error);
    }
}

// Enter key support
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("cityInput").addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            searchWeather();
        }
    });
});
