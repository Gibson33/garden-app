// Prompted values to determine user input for desired season and plant type
let season = prompt("Enter the season you would like to plant in:");
let plantType = prompt("Enter the type of plant you would like to plant:");

// Variable to hold gardening advice
let advice = "";

// Determine advice based on the season
if (season === "summer") {
  advice += "Water your plants regularly and provide some shade.\n";
} else if (season === "winter") {
  advice += "Protect your plants from frost with covers.\n";
} else {
  advice += "No advice for this season.\n";
}

// Determine advice based on the plant type
if (plantType === "flower") {
  advice += "Use fertiliser to encourage blooms.";
} else if (plantType === "vegetable") {
  advice += "Keep an eye out for pests!";
} else {
  advice += "No advice for this type of plant.";
}

// Log the generated advice to the console
console.log(advice);

// TODO: Examples of possible features to add:
// - Store advice in an object for multiple plants and seasons.
// - Suggest plants that thrive in the given season.
