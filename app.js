// ================================
// WEATHER APP PRO
// ================================

// Replace this with your OpenWeather API Key
const apiKey = "c342a11709c44809b898b25c2f08e13a";

// API URL
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


// ================================
// SELECT HTML ELEMENTS
// ================================

const homePage = document.getElementById("homePage");
const weatherPage = document.getElementById("weatherPage");
const errorPage = document.getElementById("errorPage");

const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const tryAgain = document.getElementById("tryAgainBtn");

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const loader = document.getElementById("loader");

const weatherIcon = document.getElementById("weatherIcon");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherStatus = document.getElementById("weatherStatus");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");


// ================================
// START BUTTON
// ================================

startBtn.addEventListener("click", () => {

    homePage.style.display = "none";
    weatherPage.style.display = "flex";

});


// ================================
// BACK BUTTON
// ================================

backBtn.addEventListener("click", () => {

    weatherPage.style.display = "none";
    errorPage.style.display = "none";
    homePage.style.display = "flex";

});


// ================================
// TRY AGAIN BUTTON
// ================================

tryAgain.addEventListener("click", () => {

    errorPage.style.display = "none";
    weatherPage.style.display = "flex";

    loader.style.display = "none";

    cityInput.value = "";
    cityInput.focus();

});
// ================================
// GET WEATHER
// ================================

async function checkWeather(city){

    loader.style.display = "block";

    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if(response.status == 404){
        weatherPage.style.display = "none";
        errorPage.style.display = "flex";

        return;
    }

    const data = await response.json();

    cityName.innerHTML = data.name;
  const dateTime = document.getElementById("dateTime");

const now = new Date();

dateTime.innerHTML = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
}) + "<br>" + now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
});
    
    temperature.innerHTML = Math.round(data.main.temp) + "°C";
    weatherStatus.innerHTML = data.weather[0].main;

    humidity.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + " km/h";
    pressure.innerHTML = data.main.pressure + " hPa";
    visibility.innerHTML = (data.visibility / 1000) + " km";
    document.getElementById("feelsLike").innerHTML = Math.round(data.main.feels_like) + "°C";
    const sunrise = new Date(data.sys.sunrise * 1000);
const sunset = new Date(data.sys.sunset * 1000);

document.getElementById("sunrise").innerHTML =
sunrise.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
});

document.getElementById("sunset").innerHTML =
sunset.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
});
    loader.style.display = "none";


    // ================================
    // WEATHER ICONS
    // ================================

    if(data.weather[0].main == "Clouds"){

        weatherIcon.src = "images/clouds.png";

    }

    else if(data.weather[0].main == "Clear"){

        weatherIcon.src = "images/clear.png";

    }

    else if(data.weather[0].main == "Rain"){

        weatherIcon.src = "images/rain.png";

    }

    else if(data.weather[0].main == "Drizzle"){

        weatherIcon.src = "images/drizzle.png";

    }

    else if(data.weather[0].main == "Mist"){

        weatherIcon.src = "images/mist.png";

    }

    else if(data.weather[0].main == "Snow"){

        weatherIcon.src = "images/snow.png";

    }

    else if(data.weather[0].main == "Thunderstorm"){

        weatherIcon.src = "images/thunderstorm.png";

    }

}
// ================================
// SEARCH BUTTON
// ================================

searchBtn.addEventListener("click", () => {

    checkWeather(cityInput.value);

});

cityInput.addEventListener("keydown", (event) => {

    if(event.key === "Enter"){

        checkWeather(cityInput.value);

    }

});


// ================================
// ENTER KEY SEARCH
// ================================

cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        checkWeather(cityInput.value);

    }

});
// ================================
// DARK MODE
// ================================

const themeBtn = document.getElementById("themeBtn");
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.querySelector("i").classList.remove("fa-moon");
    themeBtn.querySelector("i").classList.add("fa-sun");
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("dark")){

    localStorage.setItem("theme", "dark");

    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");

}

   else{

    localStorage.setItem("theme", "light");

    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");

}

});
// ===============================
// CURRENT LOCATION WEATHER
// ===============================

const locationBtn = document.getElementById("locationBtn");

locationBtn.addEventListener("click", () => {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(getPosition, showLocationError);

    } else {

        alert("Geolocation is not supported by your browser.");

    }

});

function getPosition(position){

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    getWeatherByLocation(lat, lon);

}

async function getWeatherByLocation(lat, lon){

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);

    const data = await response.json();

checkWeather(data.name);

}

function showLocationError(){

    alert("Unable to get your location.");

}
