// Function to get gardening advice based on season
function getSeasonAdvice(season) {
  if (season === "summer") {
    return "Water your plants regularly and provide some shade.\n";
  } else if (season === "winter") {
    return "Protect your plants from frost with covers.\n";
  } else {
    return "No advice for this season.\n";
  }
}

// Function to get gardening advice based on plant type
function getPlantAdvice(plantType) {
  if (plantType === "flower") {
    return "Use fertiliser to encourage blooms.";
  } else if (plantType === "vegetable") {
    return "Keep an eye out for pests!";
  } else {
    return "No advice for this type of plant.";
  }
}

// Main function to generate complete gardening advice
function generateGardeningAdvice(season, plantType) {
  let advice = "";
  advice += getSeasonAdvice(season);
  advice += getPlantAdvice(plantType);
  return advice;
}

// Prompted values to determine user input
let season = prompt("Enter the season you would like to plant in:");
let plantType = prompt("Enter the type of plant you would like to plant:");

// Generate and log the advice
let advice = generateGardeningAdvice(season, plantType);
console.log(advice);

// TODO: Examples of possible features to add:
// - Store advice in an object for multiple plants and seasons.
// - Suggest plants that thrive in the given season.
