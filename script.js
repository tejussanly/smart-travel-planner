// ===================================================
//  SMART TRAVEL PLANNER – script.js
//  Every task is marked with its number (Task 1 ... Task 30)
// ===================================================

// ---------- Small helper functions ----------

// Get an element by its id
function el(id) {
  return document.getElementById(id);
}

// Show a message inside an output box (type: "", "error" or "success")
function show(id, message, type) {
  const box = el(id);
  box.textContent = message;
  box.className = "output " + (type || "");
}

// Turn "120, 300, 45.5" into [120, 300, 45.5]. Returns null if something is not a number.
function parseNumberList(text) {
  const parts = text.split(",").map(function (p) { return p.trim(); }).filter(function (p) { return p !== ""; });
  if (parts.length === 0) return null;
  const numbers = parts.map(Number);
  for (let i = 0; i < numbers.length; i++) {
    if (isNaN(numbers[i])) return null;
  }
  return numbers;
}


// ===================================================
//  STRING MANIPULATION (Tasks 1–6)
// ===================================================

// Task 1 – Reverse a destination name
function reverseDestination() {
  const name = el("reverseInput").value.trim();
  if (name === "") {
    show("out1", "Please enter a destination name.", "error");
    return;
  }
  const reversed = name.split("").reverse().join("");
  show("out1", name + " backwards is: " + reversed);
}

// Task 2 – First and last three characters
function firstAndLastThree() {
  const name = el("extractInput").value.trim();
  if (name.length < 3) {
    show("out2", "Please enter a destination with at least 3 characters.", "error");
    return;
  }
  const firstThree = name.slice(0, 3);   // or name.substring(0, 3)
  const lastThree = name.slice(-3);      // or name.substring(name.length - 3)
  show("out2", "Your tag code: " + firstThree.toUpperCase() + "-" + lastThree.toUpperCase() + "\n(first three: " + firstThree + ", last three: " + lastThree + ")");
}

// Task 3 – Longest word in a travel description
function findLongestWord() {
  const text = el("longestInput").value.trim();
  if (text === "") {
    show("out3", "Please enter a travel description.", "error");
    return;
  }
  const words = text.split(/\s+/);
  let longest = "";
  for (let i = 0; i < words.length; i++) {
    const word = words[i].replace(/[^a-zA-Z0-9'-]/g, ""); // remove punctuation
    if (word.length > longest.length) {
      longest = word;
    }
  }
  show("out3", "Longest word: " + longest + " (" + longest.length + " letters)");
}

// Task 4 – Convert a description to Title Case
function convertToTitleCase() {
  const text = el("titleInput").value.trim();
  if (text === "") {
    show("out4", "Please enter a travel description.", "error");
    return;
  }
  const titleCase = text
    .toLowerCase()
    .split(" ")
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
  show("out4", titleCase);
}

// Task 5 – Replace a destination in a sentence
function replaceDestination() {
  const sentence = el("sentenceInput").value;
  const oldDest = el("oldDestination").value.trim();
  const newDest = el("newDestination").value.trim();

  if (sentence.trim() === "" || oldDest === "" || newDest === "") {
    show("out5", "Please fill in the sentence and both destinations.", "error");
    return;
  }
  if (!sentence.includes(oldDest)) {
    show("out5", '"' + oldDest + '" was not found in the sentence.', "error");
    return;
  }
  const result = sentence.split(oldDest).join(newDest); // replaces every occurrence
  show("out5", "New sentence: " + result, "success");
}

// Task 6 – Count vowels in a description
function countVowels() {
  const text = el("vowelInput").value;
  if (text.trim() === "") {
    show("out6", "Please enter a destination description.", "error");
    return;
  }
  const vowels = text.match(/[aeiou]/gi); // g = all, i = upper and lower case
  const count = vowels ? vowels.length : 0;
  show("out6", "Number of vowels: " + count);
}


// ===================================================
//  ARRAYS AND ARRAY METHODS (Tasks 7–14)
// ===================================================

let destinations = [];   // filled by Task 7

// Task 7 – Store five destinations in an array
function storeDestinations() {
  const inputs = document.querySelectorAll(".destInput");
  const temp = [];
  for (let i = 0; i < inputs.length; i++) {
    const value = inputs[i].value.trim();
    if (value === "") {
      show("out7", "Please fill in all five places.", "error");
      return;
    }
    temp.push(value);
  }
  destinations = temp;
  show("out7", "Wishlist saved: " + destinations.join(" · "), "success");
}

// Task 8 – Display the third destination
function showThirdDestination() {
  if (destinations.length < 3) {
    show("out8", "Save your top 5 wishlist first.", "error");
    return;
  }
  show("out8", "Your number 3 pick is " + destinations[2] + "."); // index 2 = third item
}

// Task 9 – Create an array with popups and show the final destination
function popupDestinations() {
  const howMany = prompt("How many stops are on your route?", "5");
  if (howMany === null) return; // user pressed Cancel

  const count = parseInt(howMany);
  if (isNaN(count) || count < 1) {
    show("out9", "Please enter a valid number (1 or more).", "error");
    return;
  }

  const popupArray = [];
  for (let i = 1; i <= count; i++) {
    const dest = prompt("Stop " + i + " of " + count + ": where are you going?");
    if (dest === null) break;              // Cancel stops early
    if (dest.trim() !== "") popupArray.push(dest.trim());
  }

  if (popupArray.length === 0) {
    show("out9", "No stops were added.", "error");
    return;
  }
  const finalDestination = popupArray[popupArray.length - 1];
  show("out9", "Your route: " + popupArray.join(" → ") + "\nFinal destination: " + finalDestination + " 🏁", "success");
}

// Task 10 – Search a destination and display its index
function searchDestination() {
  const search = el("searchInput").value.trim();
  if (destinations.length === 0) {
    show("out10", "Save your top 5 wishlist first.", "error");
    return;
  }
  if (search === "") {
    show("out10", "Type a place to search for.", "error");
    return;
  }
  const index = destinations.findIndex(function (d) {
    return d.toLowerCase() === search.toLowerCase();
  });
  if (index === -1) {
    show("out10", search + " is not on your wishlist (index -1).", "error");
  } else {
    show("out10", destinations[index] + " is number " + (index + 1) + " on your wishlist (array index " + index + ").", "success");
  }
}

// Task 11 – Convert euros with map()
function convertExpenses() {
  const euros = parseNumberList(el("euroInput").value);
  const rate = parseFloat(el("rateInput").value);

  if (euros === null) {
    show("out11", "Enter expenses as numbers separated by commas.", "error");
    return;
  }
  if (isNaN(rate) || rate <= 0) {
    show("out11", "Enter a positive conversion multiplier.", "error");
    return;
  }
  const converted = euros.map(function (amount) {
    return (amount * rate).toFixed(2);
  });
  show("out11", euros.map(function (e, i) { return "€" + e + " → " + converted[i]; }).join("\n"));
}

// Task 12 – Sort prices in descending order
function sortPricesDescending() {
  const prices = parseNumberList(el("pricesInput").value);
  if (prices === null) {
    show("out12", "Enter prices as numbers separated by commas.", "error");
    return;
  }
  const sorted = prices.slice().sort(function (a, b) {
    return b - a; // b - a = highest first
  });
  show("out12", "Highest to lowest: €" + sorted.join(", €"));
}

// Itinerary used by Tasks 13 and 14
let itinerary = ["Paris", "Rome", "Barcelona", "Amsterdam", "Prague"];

function showItinerary() {
  ["itineraryDisplay13", "itineraryDisplay14"].forEach(function (id) {
    const box = el(id);
    box.innerHTML = "";
    itinerary.forEach(function (place, i) {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = (i + 1) + ". " + place;
      box.appendChild(chip);
    });
  });
}

// Task 13 – Replace one destination with splice()
function replaceInItinerary() {
  const index = parseInt(el("replaceIndex").value) - 1; // stop 1 = index 0
  const newDest = el("replaceWith").value.trim();

  if (isNaN(index) || index < 0 || index >= itinerary.length) {
    show("out13", "Choose a stop number from 1 to " + itinerary.length + ".", "error");
    return;
  }
  if (newDest === "") {
    show("out13", "Type the new destination.", "error");
    return;
  }
  const removed = itinerary.splice(index, 1, newDest); // remove 1 item, add newDest
  showItinerary();
  show("out13", "Replaced " + removed[0] + " with " + newDest + ".", "success");
}

// Task 14 – Remove and insert at the same time with splice()
function removeAndInsert() {
  const index = parseInt(el("spliceIndex").value) - 1; // stop 1 = index 0
  const count = parseInt(el("removeCount").value);
  const newItems = el("insertItems").value
    .split(",")
    .map(function (s) { return s.trim(); })
    .filter(function (s) { return s !== ""; });

  if (isNaN(index) || index < 0 || index > itinerary.length) {
    show("out14", "Choose a starting stop from 1 to " + (itinerary.length + 1) + ".", "error");
    return;
  }
  if (isNaN(count) || count < 0) {
    show("out14", "Enter how many stops to remove (0 or more).", "error");
    return;
  }
  if (newItems.length === 0) {
    show("out14", "Add at least one new stop.", "error");
    return;
  }
  const removed = itinerary.splice(index, count, ...newItems);
  showItinerary();
  show("out14",
    "Removed: " + (removed.length ? removed.join(", ") : "nothing") +
    "\nInserted: " + newItems.join(", "), "success");
}


// ===================================================
//  FUNCTIONS AND CALCULATIONS (Tasks 15–19)
// ===================================================

// Task 15 – Calculator with four operations
function calculate(operator) {
  const a = parseFloat(el("calcA").value);
  const b = parseFloat(el("calcB").value);

  if (isNaN(a) || isNaN(b)) {
    show("out15", "Please enter two numbers.", "error");
    return;
  }

  let result;
  switch (operator) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "*": result = a * b; break;
    case "/":
      if (b === 0) {
        show("out15", "Cannot divide by zero.", "error");
        return;
      }
      result = a / b;
      break;
  }
  show("out15", a + " " + operator + " " + b + " = €" + result.toFixed(2));
}

// Task 16 – Total travel cost
function calculateTotalCost(transport, accommodation, food) {
  return transport + accommodation + food;
}

function showTotalCost() {
  const transport = parseFloat(el("transportCost").value);
  const accommodation = parseFloat(el("accommodationCost").value);
  const food = parseFloat(el("foodCost").value);

  if (isNaN(transport) || isNaN(accommodation) || isNaN(food)) {
    show("out16", "Please fill in all three costs.", "error");
    return;
  }
  if (transport < 0 || accommodation < 0 || food < 0) {
    show("out16", "Costs cannot be negative.", "error");
    return;
  }
  const total = calculateTotalCost(transport, accommodation, food);
  show("out16", "Total travel cost: €" + total.toFixed(2), "success");
}

// Task 17 – Average daily expense
function calculateAverageDaily(totalCost, days) {
  return totalCost / days;
}

function showAverageDaily() {
  const total = parseFloat(el("avgTotal").value);
  const days = parseInt(el("avgDays").value);

  if (isNaN(total) || total < 0) {
    show("out17", "Enter a valid total cost.", "error");
    return;
  }
  if (isNaN(days) || days <= 0) {
    show("out17", "Number of days must be at least 1.", "error");
    return;
  }
  const average = calculateAverageDaily(total, days);
  show("out17", "Average daily expense: €" + average.toFixed(2), "success");
}

// Task 18 – Most expensive of three destinations
function findMostExpensive(price1, price2, price3) {
  return Math.max(price1, price2, price3);
}

function showMostExpensive() {
  const names = [el("name1").value.trim(), el("name2").value.trim(), el("name3").value.trim()];
  const prices = [parseFloat(el("price1").value), parseFloat(el("price2").value), parseFloat(el("price3").value)];

  for (let i = 0; i < 3; i++) {
    if (names[i] === "" || isNaN(prices[i])) {
      show("out18", "Please enter a name and price for all three destinations.", "error");
      return;
    }
  }
  const highest = findMostExpensive(prices[0], prices[1], prices[2]);
  const index = prices.indexOf(highest);
  show("out18", "Most expensive: " + names[index] + " (€" + highest.toFixed(2) + ")", "success");
}

// Task 19 – Number of days between two dates
function calculateTravelDays(startDate, endDate) {
  const oneDay = 1000 * 60 * 60 * 24; // milliseconds in one day
  return Math.round((endDate - startDate) / oneDay);
}

function showTravelDays() {
  const startValue = el("daysStart").value;
  const endValue = el("daysEnd").value;

  if (startValue === "" || endValue === "") {
    show("out19", "Please choose both dates.", "error");
    return;
  }
  const days = calculateTravelDays(new Date(startValue), new Date(endValue));
  if (days < 0) {
    show("out19", "The end date must be after the start date.", "error");
    return;
  }
  show("out19", "Your trip is " + days + " day" + (days === 1 ? "" : "s") + " long.", "success");
}


// ===================================================
//  INPUT AND VALIDATION (Tasks 20–23)
// ===================================================

// Task 20 – Booking reference with exactly 8 characters
function askBookingReference() {
  let reference = prompt("Enter your booking reference (exactly 8 characters):");

  while (reference !== null && reference.trim().length !== 8) {
    alert("Invalid! The reference must have exactly 8 characters. You entered " + reference.trim().length + ".");
    reference = prompt("Enter your booking reference (exactly 8 characters):");
  }

  if (reference === null) {
    show("out20", "No reference entered.", "error");
  } else {
    show("out20", "Booking " + reference.trim().toUpperCase() + " found. Have a great trip! ✈️", "success");
  }
}

// Task 21 – Two popup values: numbers → arithmetic, strings → concatenation
function isNumeric(value) {
  return value.trim() !== "" && !isNaN(value);
}

function twoPopupValues() {
  const first = prompt("Enter the first value:");
  if (first === null) return;
  const second = prompt("Enter the second value:");
  if (second === null) return;

  if (isNumeric(first) && isNumeric(second)) {
    const a = Number(first);
    const b = Number(second);
    let text = "Both values are numbers:\n";
    text += a + " + " + b + " = " + (a + b) + "\n";
    text += a + " - " + b + " = " + (a - b) + "\n";
    text += a + " × " + b + " = " + (a * b) + "\n";
    text += a + " ÷ " + b + " = " + (b === 0 ? "cannot divide by zero" : (a / b).toFixed(2));
    show("out21", text, "success");
  } else if (!isNumeric(first) && !isNumeric(second)) {
    show("out21", "Your trip name: " + first + " " + second + " ✨", "success");
  } else {
    show("out21", "One value is a number and the other is text, so they cannot be combined.", "error");
  }
}

// Task 22 – Budget must be a positive number
function isValidBudget(value) {
  const pattern = /^\d+(\.\d{1,2})?$/; // digits only, optional 2 decimals
  return pattern.test(value.trim()) && Number(value) > 0;
}

function checkBudget() {
  const value = el("budgetCheck").value;
  if (isValidBudget(value)) {
    show("out22", "Looks good! Your budget is €" + Number(value).toFixed(2) + ".", "success");
  } else {
    show("out22", "Invalid budget. Use positive numbers only (e.g. 1500 or 1500.50).", "error");
  }
}

// Task 23 – Departure must be earlier than return
function isValidDateRange(departure, returnDate) {
  if (departure === "" || returnDate === "") return false;
  return new Date(departure) < new Date(returnDate);
}

function checkDates() {
  const departure = el("checkDeparture").value;
  const returnDate = el("checkReturn").value;

  if (departure === "" || returnDate === "") {
    show("out23", "Please choose both dates.", "error");
  } else if (isValidDateRange(departure, returnDate)) {
    show("out23", "Your dates look good. ✔️", "success");
  } else {
    show("out23", "Your departure date must be before your return date.", "error");
  }
}


// ===================================================
//  FORMS AND DATA HANDLING (Tasks 24–26)
// ===================================================

let bookings = [];

// Task 24 – Booking form submit
function submitBooking(event) {
  event.preventDefault(); // stop the page from reloading

  const booking = {
    name: el("bName").value.trim(),
    email: el("bEmail").value.trim(),
    destination: el("bDestination").value.trim(),
    departure: el("bDeparture").value,
    returnDate: el("bReturn").value,
    budget: el("bBudget").value.trim()
  };

  const errors = [];
  if (booking.name === "") errors.push("• Traveller name is required.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) errors.push("• Enter a valid email address.");
  if (booking.destination === "") errors.push("• Destination is required.");
  if (!isValidDateRange(booking.departure, booking.returnDate)) errors.push("• Departure date must be earlier than the return date.");
  if (!isValidBudget(booking.budget)) errors.push("• Budget must be a positive number.");

  if (errors.length > 0) {
    el("formErrors").textContent = errors.join("\n");
    return;
  }

  el("formErrors").textContent = "";
  bookings.push(booking);
  displayBookings();
  el("bookingForm").reset();
}

// Task 25 – Show bookings in the table
function displayBookings() {
  const tbody = el("bookingTableBody");
  tbody.innerHTML = "";

  if (bookings.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="7">No bookings yet. Your trips will appear here.</td></tr>';
    return;
  }

  bookings.forEach(function (b, i) {
    const row = tbody.insertRow();
    const values = [i + 1, b.name, b.email, b.destination, b.departure, b.returnDate, Number(b.budget).toFixed(2)];
    values.forEach(function (v) {
      row.insertCell().textContent = v;
    });
  });
}

// Task 26 – Reset: clear the form, the errors and all displayed bookings
function resetBookings() {
  el("bookingForm").reset();
  el("formErrors").textContent = "";
  bookings = [];
  displayBookings();
}


// ===================================================
//  OBJECTS, TIME AND EVENTS (Tasks 27–30)
// ===================================================

// Task 27 – Traveller object
const traveller = {
  name: "Anna Kovalenko",
  age: 24,
  nationality: "Ukrainian",
  preferredDestination: "Lisbon",

  updateDestination: function (newDestination) {
    this.preferredDestination = newDestination;
  }
};

function displayTraveller() {
  el("travellerDisplay").textContent =
    "Name: " + traveller.name +
    "\nAge: " + traveller.age +
    "\nNationality: " + traveller.nationality +
    "\nPreferred destination: " + traveller.preferredDestination;
}

function updatePreferredDestination() {
  const newDest = el("newPreferred").value.trim();
  if (newDest === "") {
    alert("Please enter a new preferred destination.");
    return;
  }
  traveller.updateDestination(newDest);
  displayTraveller();
  el("newPreferred").value = "";
}

// Task 28 – Three destination objects shown as cards
const destinationCards = [
  { name: "Paris", country: "France", price: 850, nights: 5, icon: "🗼", description: "City of lights, art galleries and riverside cafés." },
  { name: "Kyoto", country: "Japan", price: 1600, nights: 7, icon: "⛩️", description: "Ancient temples, zen gardens and tea houses." },
  { name: "Cape Town", country: "South Africa", price: 1300, nights: 6, icon: "🏔️", description: "Table Mountain, golden beaches and wildlife." }
];

function renderCards() {
  const container = el("cardContainer");
  container.innerHTML = "";

  destinationCards.forEach(function (dest) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<div class="icon">' + dest.icon + "</div>" +
      "<h3>" + dest.name + "</h3>" +
      '<p class="country">📍 ' + dest.country + "</p>" +
      "<p>" + dest.description + "</p>" +
      '<div class="card-footer"><span class="nights">' + dest.nights + ' nights</span>' +
      '<span class="price">from €' + dest.price + "</span></div>";

    // Task 30 – Mouse-over changes the look, mouse-out restores it
    card.addEventListener("mouseover", function () {
      card.style.backgroundColor = "#0f766e";
      card.style.color = "white";
      card.style.transform = "translateY(-8px) scale(1.03)";
      card.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.25)";
    });

    card.addEventListener("mouseout", function () {
      card.style.backgroundColor = "";
      card.style.color = "";
      card.style.transform = "";
      card.style.boxShadow = "";
    });

    container.appendChild(card);
  });
}

// Task 29 – Live countdown to departure
let countdownTimer = null;

function startCountdown() {
  const value = el("countdownDate").value;
  if (value === "") {
    show("out29", "Please choose a departure date and time.", "error");
    return;
  }
  const departure = new Date(value);
  if (departure <= new Date()) {
    show("out29", "Please choose a date and time in the future.", "error");
    return;
  }

  clearInterval(countdownTimer); // stop any timer that is already running
  show("out29", "Countdown to " + departure.toLocaleString() + " started!", "success");
  updateCountdown(departure);
  countdownTimer = setInterval(function () {
    updateCountdown(departure);
  }, 1000);
}

function updateCountdown(departure) {
  const difference = departure - new Date(); // milliseconds left

  if (difference <= 0) {
    clearInterval(countdownTimer);
    el("cdDays").textContent = 0;
    el("cdHours").textContent = 0;
    el("cdMinutes").textContent = 0;
    el("cdSeconds").textContent = 0;
    show("out29", "🎉 It's departure time! Have a great trip!", "success");
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  el("cdDays").textContent = days;
  el("cdHours").textContent = hours;
  el("cdMinutes").textContent = minutes;
  el("cdSeconds").textContent = seconds;
}


// ===================================================
//  RUN WHEN THE PAGE LOADS
// ===================================================
showItinerary();      // Tasks 13 & 14
displayTraveller();   // Task 27
renderCards();        // Tasks 28 & 30
