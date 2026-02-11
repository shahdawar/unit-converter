const catgSelect = document.getElementById("unt");
const selectFr = document.getElementById("st");
const selectTo = document.getElementById("stt");
const speedFrom = document.getElementById("funt");
const speedTo = document.getElementById("tount");
const timeFrom = document.getElementById("funtsec");
const timeTo = document.getElementById("tountsec");
const lengthFrom = document.getElementById("funttr");
const lengthTo = document.getElementById("tounttr");
const massFrom = document.getElementById("funtqtr");
const massTo = document.getElementById("tountqtr");

function hideAll() {
  selectFr.style.display = "none";
  selectTo.style.display = "none";
  speedFrom.style.display = "none";
  speedTo.style.display = "none";
  timeFrom.style.display = "none";
  timeTo.style.display = "none";
  lengthFrom.style.display = "none";
  lengthTo.style.display = "none";
  massFrom.style.display = "none";
  massTo.style.display = "none";
}

catgSelect.addEventListener("change", function () {
  hideAll();
  const value = catgSelect.value;
  if (value === "Speed") {
    speedFrom.style.display = "block";
    speedTo.style.display = "block";
  } else if (value === "Time") {
    timeFrom.style.display = "block";
    timeTo.style.display = "block";
  } else if (value === "Length") {
    lengthFrom.style.display = "block";
    lengthTo.style.display = "block";
  } else if (value === "Mass") {
    massFrom.style.display = "block";
    massTo.style.display = "block";
  } else {
    selectFr.style.display = "block";
    selectTo.style.display = "block";
  }
});
function convert() {
  const screenOne = document.getElementById("firstScrn");
  const screenTwo = document.getElementById("secondScrn");

  const fromUnit = speedFrom.value;
  const toUnit = speedTo.value;

  const value = parseFloat(screenOne.value);

  if (fromUnit === toUnit) {
    result = value;
  } else if (fromUnit === "km/hr" && toUnit === "mile/hr") {
    result = value / 1.609;
  } else if (fromUnit === "mile/hr" && toUnit === "km/hr") {
    result = value * 1.609;
  } else if (fromUnit === "meter/s" && toUnit === "km/hr") {
    result = value * 3.6;
  } else if (fromUnit === "km/hr" && toUnit === "meter/s") {
    result = value / 3.6;
  } else if (fromUnit === "km/hr" && toUnit === "foot/s") {
    result = value / 1.097;
  } else if (fromUnit === "foot/s" && toUnit === "km/hr") {
    result = value * 1.097;
  } else if (fromUnit === "foot/s" && toUnit === "meter/s") {
    result = value / 3.281;
  } else if (fromUnit === "meter/s" && toUnit === "foot/s") {
    result = value * 3.281;
  } else if (fromUnit === "foot/s" && toUnit === "mile/hr") {
    result = value / 1.467;
  } else if (fromUnit === "mile/hr" && toUnit === "foot/s") {
    result = value * 1.467;
  } else if (fromUnit === "mile/hr" && toUnit === "meter/s") {
    result = value / 2.237;
  } else if (fromUnit === "meter/s" && toUnit === "mile/hr") {
    result = value * 2.237;
  }
  screenTwo.value = result.toFixed(4);
}
function converts() {
  const screenOne = document.getElementById("firstScrn");
  const screenTwo = document.getElementById("secondScrn");
  const fromUnit = timeFrom.value;
  const toUnit = timeTo.value;
  const value = parseFloat(screenOne.value);
  if (fromUnit === toUnit) {
    result = value;
  } else if (fromUnit === "ns" && toUnit === "ms") {
    result = value / 1000;
  } else if (fromUnit === "ms" && toUnit === "ns") {
    result = value * 1000;
  } else if (fromUnit === "ns" && toUnit === "mis") {
    result = value / 1e6;
    result = result.toExponential();
  } else if (fromUnit === "mis" && toUnit === "ns") {
    result = value * 1e6;
    result = result.toExponential();
  } else if (fromUnit === "ns" && toUnit === "s") {
    result = value / 1e9;
    result = result.toExponential();
  } else if (fromUnit === "s" && toUnit === "ns") {
    result = value * 1e9;
    result = result.toExponential();
  } else if (fromUnit === "ns" && toUnit === "m") {
    result = value / 6e10;
    result = result.toExponential(2);
  } else if (fromUnit === "m" && toUnit === "ns") {
    result = value * 6e10;
    result = result.toExponential();
  } else if (fromUnit === "ns" && toUnit === "h") {
    result = value / 3.6e12;
    result = result.toExponential(3);
  } else if (fromUnit === "h" && toUnit === "ns") {
    result = value * 3.6e12;
    result = result.toExponential(3);
  } else if (fromUnit === "ns" && toUnit === "d") {
    result = value / 8.64e13;
    result = result.toExponential(3);
  } else if (fromUnit === "d" && toUnit === "ns") {
    result = value * 8.64e13;
    result = result.toExponential(3);
  } else if (fromUnit === "ns" && toUnit === "w") {
    result = value / 6.048e14;
    result = result.toExponential(3);
  } else if (fromUnit === "w" && toUnit === "ns") {
    result = value * 6.048e14;
    result = result.toExponential(3);
  } else if (fromUnit === "ns" && toUnit === "mo") {
    result = value / 2.628e15;
    result = result.toExponential(3);
  } else if (fromUnit === "mo" && toUnit === "ns") {
    result = value * 2.628e15;
    result = result.toExponential(3);
  } else if (fromUnit === "ns" && toUnit === "y") {
    result = value / 3.154e16;
    result = result.toExponential(3);
  } else if (fromUnit === "y" && toUnit === "ns") {
    result = value * 3.154e16;
    result = result.toExponential(3);
  } else if (fromUnit === "ms" && toUnit === "mis") {
    result = value / 1000;
  } else if (fromUnit === "mis" && toUnit === "ms") {
    result = value * 1000;
  } else if (fromUnit === "ms" && toUnit === "s") {
    result = value / 1e6;
    result = result.toExponential(3);
  } else if (fromUnit === "s" && toUnit === "ms") {
    result = value * 1e6;
    result = result.toExponential(3);
  } else if (fromUnit === "ms" && toUnit === "m") {
    result = value / 6e7;
    result = result.toExponential(3);
  } else if (fromUnit === "m" && toUnit === "ms") {
    result = value * 6e7;
    result = result.toExponential(3);
  } else if (fromUnit === "ms" && toUnit === "h") {
    result = value / 3.6e9;
    result = result.toExponential(3);
  } else if (fromUnit === "h" && toUnit === "ms") {
    result = value * 3.6e9;
    result = result.toExponential(3);
  } else if (fromUnit === "ms" && toUnit === "d") {
    result = value / 8.64e10;
    result = result.toExponential(3);
  } else if (fromUnit === "d" && toUnit === "ms") {
    result = value * 8.64e10;
    result = result.toExponential(3);
  } else if (fromUnit === "ms" && toUnit === "w") {
    result = value / 6.048e11;
    result = result.toExponential(3);
  } else if (fromUnit === "w" && toUnit === "ms") {
    result = value * 6.048e11;
    result = result.toExponential(3);
  } else if (fromUnit === "ms" && toUnit === "mo") {
    result = value / 2.628e12;
    result = result.toExponential(3);
  } else if (fromUnit === "mo" && toUnit === "ms") {
    result = value * 2.628e12;
    result = result.toExponential(3);
  } else if (fromUnit === "ms" && toUnit === "y") {
    result = value / 3.154e16;
    result = result.toExponential(3);
  } else if (fromUnit === "y" && toUnit === "ms") {
    result = value * 3.154e16;
    result = result.toExponential(3);
  } else if (fromUnit === "mis" && toUnit === "s") {
    result = value / 1000;
  } else if (fromUnit === "s" && toUnit === "mis") {
    result = value * 1000;
  } else if (fromUnit === "mis" && toUnit === "m") {
    result = value / 60000;
    result = result.toExponential(3);
  } else if (fromUnit === "m" && toUnit === "mis") {
    result = value * 60000;
    result = result.toExponential(3);
  } else if (fromUnit === "mis" && toUnit === "h") {
    result = value / 3.6e6;
    result = result.toExponential(3);
  } else if (fromUnit === "h" && toUnit === "mis") {
    result = value * 3.6e6;
    result = result.toExponential(3);
  } else if (fromUnit === "mis" && toUnit === "d") {
    result = value / 8.64e7;
    result = result.toExponential(3);
  } else if (fromUnit === "d" && toUnit === "mis") {
    result = value * 8.64e7;
    result = result.toExponential(3);
  } else if (fromUnit === "mis" && toUnit === "w") {
    result = value / 6.048e8;
    result = result.toExponential(3);
  } else if (fromUnit === "w" && toUnit === "mis") {
    result = value * 6.048e8;
    result = result.toExponential(3);
  } else if (fromUnit === "mis" && toUnit === "mo") {
    result = value / 2.628e9;
    result = result.toExponential(3);
  } else if (fromUnit === "mo" && toUnit === "mis") {
    result = value * 2.628e9;
    result = result.toExponential(3);
  } else if (fromUnit === "mis" && toUnit === "y") {
    result = value / 3.154e10;
    result = result.toExponential(3);
  } else if (fromUnit === "y" && toUnit === "mis") {
    result = value * 3.154e10;
    result = result.toExponential(3);
  } else if (fromUnit === "s" && toUnit === "m") {
    result = value / 60;
    result = result.toFixed(5);
  } else if (fromUnit === "m" && toUnit === "s") {
    result = value * 60;
  } else if (fromUnit === "s" && toUnit === "h") {
    result = value / 3600;
    result = result.toFixed(5);
  } else if (fromUnit === "h" && toUnit === "s") {
    result = value * 3600;
  } else if (fromUnit === "s" && toUnit === "d") {
    result = value / 86400;
    result = result.toFixed(5);
  } else if (fromUnit === "d" && toUnit === "s") {
    result = value * 86400;
  } else if (fromUnit === "s" && toUnit === "w") {
    result = value / 604800;
    result = result.toExponential(3);
  } else if (fromUnit === "w" && toUnit === "s") {
    result = value * 604800;
  } else if (fromUnit === "s" && toUnit === "mo") {
    result = value / 2.628e6;
    result = result.toExponential(3);
  } else if (fromUnit === "mo" && toUnit === "s") {
    result = value * 2.628e6;
  } else if (fromUnit === "s" && toUnit === "y") {
    result = value / 3.154e7;
    result = result.toExponential(3);
  } else if (fromUnit === "y" && toUnit === "s") {
    result = value * 3.154e7;
  } else if (fromUnit === "m" && toUnit === "h") {
    result = value / 60;
    result = result.toFixed(5);
  } else if (fromUnit === "h" && toUnit === "m") {
    result = value * 60;
  } else if (fromUnit === "m" && toUnit === "d") {
    result = value / 1440;
    result = result.toFixed(5);
  } else if (fromUnit === "d" && toUnit === "m") {
    result = value * 1440;
  } else if (fromUnit === "m" && toUnit === "w") {
    result = value / 10080;
    result = result.toFixed(5);
  } else if (fromUnit === "w" && toUnit === "m") {
    result = value * 10080;
  } else if (fromUnit === "m" && toUnit === "mo") {
    result = value / 43800;
    result = result.toFixed(5);
  } else if (fromUnit === "mo" && toUnit === "m") {
    result = value * 43800;
  } else if (fromUnit === "m" && toUnit === "y") {
    result = value / 525600;
    result = result.toFixed(5);
  } else if (fromUnit === "y" && toUnit === "m") {
    result = value * 525600;
  } else if (fromUnit === "h" && toUnit === "d") {
    result = value / 24;
    result = result.toFixed(4);
  } else if (fromUnit === "d" && toUnit === "h") {
    result = value * 24;
  } else if (fromUnit === "h" && toUnit === "w") {
    result = value / 168;
    result = result.toFixed(5);
  } else if (fromUnit === "w" && toUnit === "h") {
    result = value * 168;
  } else if (fromUnit === "h" && toUnit === "mo") {
    result = value / 730;
    result = result.toFixed(5);
  } else if (fromUnit === "mo" && toUnit === "h") {
    result = value * 730;
  } else if (fromUnit === "h" && toUnit === "y") {
    result = value / 8760;
    result = result.toFixed(5);
  } else if (fromUnit === "y" && toUnit === "h") {
    result = value * 8760;
  } else if (fromUnit === "d" && toUnit === "w") {
    result = value / 7;
    result = result.toFixed(5);
  } else if (fromUnit === "w" && toUnit === "d") {
    result = value * 7;
  } else if (fromUnit === "d" && toUnit === "mo") {
    result = value / 30.417;
    result = result.toFixed(5);
  } else if (fromUnit === "mo" && toUnit === "d") {
    result = value * 30.417;
  } else if (fromUnit === "d" && toUnit === "y") {
    result = value / 365;
    result = result.toFixed(5);
  } else if (fromUnit === "y" && toUnit === "d") {
    result = value * 365;
  } else if (fromUnit === "w" && toUnit === "mo") {
    result = value / 4.345;
    result = result.toFixed(5);
  } else if (fromUnit === "mo" && toUnit === "w") {
    result = value * 4.345;
  } else if (fromUnit === "w" && toUnit === "y") {
    result = value / 52.143;
    result = result.toFixed(5);
  } else if (fromUnit === "y" && toUnit === "w") {
    result = value * 52.143;
  } else if (fromUnit === "mo" && toUnit === "y") {
    result = value / 12;
    result = result.toFixed(5);
  } else if (fromUnit === "y" && toUnit === "mo") {
    result = value * 12;
  }
  screenTwo.value = result;
}
function convertss() {
  const screenOne = document.getElementById("firstScrn");
  const screenTwo = document.getElementById("secondScrn");

  const fromUnit = lengthFrom.value;
  const toUnit = lengthTo.value;
  const value = parseFloat(screenOne.value);
  if (fromUnit === toUnit) {
    result = value;
  } else if (fromUnit === "mile" && toUnit === "kilometer") {
    result = value * 1.609;
  } else if (fromUnit === "kilometer" && toUnit === "mile") {
    result = value / 1.609;
    result = result.toFixed(5);
  } else if (fromUnit === "mile" && toUnit === "meter") {
    result = value * 1609;
  } else if (fromUnit === "meter" && toUnit === "mile") {
    result = value / 1609;
    result = result.toFixed(5);
  } else if (fromUnit === "mile" && toUnit === "yard") {
    result = value * 1760;
  } else if (fromUnit === "yard" && toUnit === "mile") {
    result = value / 1760;
    result = result.toFixed(5);
  } else if (fromUnit === "mile" && toUnit === "foot") {
    result = value * 5280;
  } else if (fromUnit === "foot" && toUnit === "mile") {
    result = value / 5280;
    result = result.toFixed(5);
  } else if (fromUnit === "mile" && toUnit === "inch") {
    result = value * 63360;
  } else if (fromUnit === "inch" && toUnit === "mile") {
    result = value / 63360;
    result = result.toFixed(5);
  } else if (fromUnit === "mile" && toUnit === "centimeter") {
    result = value * 160934;
  } else if (fromUnit === "centimeter" && toUnit === "mile") {
    result = value / 160934;
    result = result.toFixed(6);
  } else if (fromUnit === "mile" && toUnit === "millimeter") {
    result = value * 1.609e6;
    result = result.toExponential(4);
  } else if (fromUnit === "millimeter" && toUnit === "mile") {
    result = value / 1.609e6;
    result = result.toExponential(4);
  } else if (fromUnit === "kilometer" && toUnit === "meter") {
    result = value * 1000;
  } else if (fromUnit === "meter" && toUnit === "kilometer") {
    result = value / 1000;
  } else if (fromUnit === "kilometer" && toUnit === "yard") {
    result = value * 1094;
  } else if (fromUnit === "yard" && toUnit === "kilometer") {
    result = value / 1094;
    result = result.toFixed(5);
  } else if (fromUnit === "kilometer" && toUnit === "foot") {
    result = value * 3281;
  } else if (fromUnit === "foot" && toUnit === "kilometer") {
    result = value / 3281;
    result = result.toFixed(5);
  } else if (fromUnit === "kilometer" && toUnit === "inch") {
    result = value * 39370;
  } else if (fromUnit === "inch" && toUnit === "kilometer") {
    result = value / 39370;
    result = result.toFixed(5);
  } else if (fromUnit === "kilometer" && toUnit === "centimeter") {
    result = value * 100000;
  } else if (fromUnit === "centimeter" && toUnit === "kilometer") {
    result = value / 100000;
    result = result.toFixed(5);
  } else if (fromUnit === "kilometer" && toUnit === "millimeter") {
    result = value * 1e6;
    result = result.toExponential(3);
  } else if (fromUnit === "millimeter" && toUnit === "kilometer") {
    result = value / 1e6;
    result = result.toExponential(3);
  } else if (fromUnit === "meter" && toUnit === "yard") {
    result = value * 1.094;
  } else if (fromUnit === "yard" && toUnit === "meter") {
    result = value / 1.094;
    result = result.toFixed(5);
  } else if (fromUnit === "meter" && toUnit === "foot") {
    result = value * 3.281;
  } else if (fromUnit === "foot" && toUnit === "meter") {
    result = value / 3.281;
    result = result.toFixed(5);
  } else if (fromUnit === "meter" && toUnit === "inch") {
    result = value * 39.37;
  } else if (fromUnit === "inch" && toUnit === "meter") {
    result = value / 39.37;
    result = result.toFixed(5);
  } else if (fromUnit === "meter" && toUnit === "centimeter") {
    result = value * 100;
  } else if (fromUnit === "centimeter" && toUnit === "meter") {
    result = value / 100;
  } else if (fromUnit === "meter" && toUnit === "millimeter") {
    result = value * 1000;
  } else if (fromUnit === "millimeter" && toUnit === "meter") {
    result = value / 1000;
    result = result.toFixed(5);
  } else if (fromUnit === "yard" && toUnit === "foot") {
    result = value * 3;
  } else if (fromUnit === "foot" && toUnit === "yard") {
    result = value / 3;
    result = result.toFixed(5);
  } else if (fromUnit === "yard" && toUnit === "inch") {
    result = value * 36;
  } else if (fromUnit === "inch" && toUnit === "yard") {
    result = value / 36;
    result = result.toFixed(5);
  } else if (fromUnit === "yard" && toUnit === "centimeter") {
    result = value * 91.44;
  } else if (fromUnit === "centimeter" && toUnit === "yard") {
    result = value / 91.44;
  } else if (fromUnit === "yard" && toUnit === "millimeter") {
    result = value * 914.4;
  } else if (fromUnit === "millimeter" && toUnit === "yard") {
    result = value / 914.4;
  } else if (fromUnit === "foot" && toUnit === "inch") {
    result = value * 12;
  } else if (fromUnit === "inch" && toUnit === "foot") {
    result = value / 12;
    result = result.toFixed(5);
  } else if (fromUnit === "foot" && toUnit === "centimeter") {
    result = value * 30.48;
  } else if (fromUnit === "centimeter" && toUnit === "foot") {
    result = value / 30.48;
  } else if (fromUnit === "foot" && toUnit === "millimeter") {
    result = value * 304.8;
  } else if (fromUnit === "millimeter" && toUnit === "foot") {
    result = value / 304.8;
  } else if (fromUnit === "inch" && toUnit === "centimeter") {
    result = value * 2.54;
  } else if (fromUnit === "centimeter" && toUnit === "inch") {
    result = value / 2.54;
  } else if (fromUnit === "inch" && toUnit === "millimeter") {
    result = value * 25.4;
  } else if (fromUnit === "millimeter" && toUnit === "inch") {
    result = value / 25.4;
  } else if (fromUnit === "centimeter" && toUnit === "millimeter") {
    result = value * 10;
  } else if (fromUnit === "millimeter" && toUnit === "centimeter") {
    result = value / 10;
  }
  screenTwo.value = result;
}
function convertes() {
  const ScreenOne = document.getElementById("firstScrn");
  const ScreenTwo = document.getElementById("secondScrn");

  const fromUnit = massFrom.value;
  const toUnit = massTo.value;

  const value = parseFloat(ScreenOne.value);
  if (fromUnit === toUnit) {
    result = value;
  } else if (fromUnit === "tone" && toUnit === "kilo") {
    result = value * 1000;
  } else if (fromUnit === "kilo" && toUnit === "tone") {
    result = value / 1000;
  } else if (fromUnit === "tone" && toUnit === "gram") {
    result = value * 1e6;
  } else if (fromUnit === "gram" && toUnit === "tone") {
    result = value / 1e6;
  } else if (fromUnit === "tone" && toUnit === "miligram") {
    result = value * 1e9;
    result = result.toExponential();
  } else if (fromUnit === "miligram" && toUnit === "tone") {
    result = value / 1e9;
  } else if (fromUnit === "tone" && toUnit === "microgram") {
    result = value * 1e12;
  } else if (fromUnit === "microgram" && toUnit === "tone") {
    result = value / 1e12;
  } else if (fromUnit === "tone" && toUnit === "pound") {
    result = value * 2205;
  } else if (fromUnit === "pound" && toUnit === "tone") {
    result = value / 2205;
    result = result.toFixed(5);
  } else if (fromUnit === "kilo" && toUnit === "gram") {
    result = value * 1000;
  } else if (fromUnit === "gram" && toUnit === "kilo") {
    result = value / 1000;
  } else if (fromUnit === "kilo" && toUnit === "miligram") {
    result = value * 1e6;
  } else if (fromUnit === "miligram" && toUnit === "kilo") {
    result = value / 1e6;
  } else if (fromUnit === "kilo" && toUnit === "microgram") {
    result = value * 1e9;
  } else if (fromUnit === "microgram" && toUnit === "kilo") {
    result = value / 1e9;
  } else if (fromUnit === "kilo" && toUnit === "pound") {
    result = value * 2.205;
  } else if (fromUnit === "pound" && toUnit === "kilo") {
    result = value / 2.205;
    result = result.toFixed(5);
  } else if (fromUnit === "gram" && toUnit === "miligram") {
    result = value * 1000;
  } else if (fromUnit === "miligram" && toUnit === "gram") {
    result = value / 1000;
  } else if (fromUnit === "gram" && toUnit === "microgram") {
    result = value * 1e6;
  } else if (fromUnit === "microgram" && toUnit === "gram") {
    result = value / 1e6;
  } else if (fromUnit === "gram" && toUnit === "pound") {
    result = value / 453.6;
    result = result.toFixed(4);
  } else if (fromUnit === "pound" && toUnit === "gram") {
    result = value * 453.6;
  } else if (fromUnit === "miligram" && toUnit === "microgram") {
    result = value * 1000;
  } else if (fromUnit === "microgram" && toUnit === "miligram") {
    result = value / 1000;
  } else if (fromUnit === "miligram" && toUnit === "pound") {
    result = value / 453600;
    result = result.toExponential(4);
  } else if (fromUnit === "pound" && toUnit === "miligram") {
    result = value * 453600;
  } else if (fromUnit === "microgram" && toUnit === "pound") {
    result = value / 4.536e8;
    result = result.toExponential(4);
  } else if (fromUnit === "pound" && toUnit === "microgram") {
    result = value * 4.536e8;
    result = result.toExponential(4);
  }
  ScreenTwo.value = result;
}
