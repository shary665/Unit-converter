const $unitInput = document.getElementById("unit-input");
const $submitBtn = document.getElementById("submit-btn");
const $inputValue = document.querySelectorAll(".input-value");
const $meterInFeet = document.getElementById("meters-in-feet");
const $feetInMeters = document.getElementById("feet-in-meters");
const $litersInGallons = document.getElementById("liters-in-gallons");
const $gallonsInLiters = document.getElementById("gallons-in-liters");
const $kilogramsInPounds = document.getElementById("kilograms-in-pounds");
const $poundsInKilograms = document.getElementById("pounds-in-kilograms");

// 1 meter = 3.281
// 1 liter = 0.264 gallon
//  1kilogram = 2.204 pound

$submitBtn.addEventListener("click", () => {
let value = $unitInput.value;

 $inputValue.forEach(element => {
     element.textContent = value;
 });
 $meterInFeet.textContent = CalcFeets(value).toFixed(3);
 $feetInMeters.textContent = CalcMeters(value).toFixed(3);
 $litersInGallons.textContent = Calcliters(value).toFixed(3);
 $gallonsInLiters.textContent =  Calcgallons(value).toFixed(3);
 $kilogramsInPounds.textContent = CalcKilogram(value).toFixed(3);
 $poundsInKilograms.textContent = CalcPounds(value).toFixed(3);
})



function CalcFeets(value){
 return value * 3.281
}
function CalcMeters(value){
 return value / 3.281
}
function Calcliters(value){
 return value * 0.264
}
function Calcgallons(value){
 return value / 0.264
}
function CalcKilogram(value){
 return value * 2.204
}
function CalcPounds(value){
 return value / 2.204
}