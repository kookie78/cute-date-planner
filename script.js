let selectedDate = "";
let selectedTime = "";
let selectedPlace = "";
let selectedFood = "";
let selectedTransport = "";

function start() {
  document.getElementById("app").innerHTML = `
    <img src="images/calendar.png" class="cute-img" />
    <h2>Select a date 📅</h2>
    <input type="date" id="date" /><br><br>
    <button onclick="saveDate()">Next 💖</button>
  `;
}

function saveDate() {
  selectedDate = document.getElementById("date").value;
  if (!selectedDate) {
    alert("Please select a date 🥺");
    return;
  }

  document.getElementById("app").innerHTML = `
    <img src="images/time.png" class="cute-img" />
    <h2>Select time ⏰</h2>
    <input type="time" id="time" /><br><br>
    <button onclick="saveTime()">Next 💕</button>
  `;
}

function saveTime() {
  selectedTime = document.getElementById("time").value;
  if (!selectedTime) {
    alert("Please select time 🥺");
    return;
  }

  document.getElementById("app").innerHTML = `
    <img src="images/place.png" class="cute-img" />
    <h2>Choose place 📍</h2>
    <button onclick="savePlace('My room')">Basantpur Area</button><br><br>
    <button onclick="savePlace('Kathmandu Area')">Jo Tum Chaho</button><br><br>
    <button onclick="savePlace('Lalitpur Area')">Lalitpur Area</button>
  `;
}

function savePlace(place) {
  selectedPlace = place;

  document.getElementById("app").innerHTML = `
    <img src="images/food.png" class="cute-img" />
    <h2>Choose food 🍽️</h2>
    <button onclick="saveFood('Keema Noodles')">Keema Noodles</button><br><br>
    <button onclick="saveFood('Meeeee')">Pork Thukpa</button><br><br>
    <button onclick="saveFood('Yomari and Bara')">Yomari and Bara</button><br><br>
    <button onclick="saveFood('Jerry and Sweets')">Samosa and Sweets</button>
  `;
}

function saveFood(food) {
  selectedFood = food;

  document.getElementById("app").innerHTML = `
    <img src="images/transport.png" class="cute-img" />
    <h2>Choose transportation 🛵</h2>
    <button onclick="saveTransport('Walking')">Walking</button><br><br>
    <button onclick="saveTransport('Bike')">Bike</button><br><br>
    <button onclick="saveTransport('Bus')">Bus</button>
  `;
}

function saveTransport(transport) {
  selectedTransport = transport;

  // FINAL cute confirmation message - boyfriend-centric with attractive title
  document.getElementById("app").innerHTML = `
    <img src="images/love.png" class="cute-img" />
    <h1 class="big-title">Date Confirmed 💖</h1>
    <p class="confirmation-text">
      I will be coming by <strong>${selectedTransport}</strong> to pick you up, 
      and we will go to <strong>${selectedPlace}</strong> at <strong>${selectedTime}</strong>. 
      You will be enjoying <strong>${selectedFood}</strong> with me. 
      Be ready with lots of love 😘. I love you dherai mero maya chuppa chuppa💖
    </p>
  `;
}

