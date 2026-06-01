const btnEl = document.getElementById("btn-el")
let inputEl = document.getElementById("input-el")
let lengthEl = document.getElementById("length-el")
let volumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")

const meterToFeet = 3.28084
const literToGallon = 0.264172
const kiloToPound = 2.20462



btnEl.addEventListener("click", function() {
    let baseValue = Number(inputEl.value)
    
    lengthEl.textContent = `${baseValue} Meters = ${(baseValue * meterToFeet).toFixed(3)} Feet | ${baseValue} Feet = ${(baseValue / meterToFeet).toFixed(3)} Meters`
    volumeEl.textContent = `${baseValue} Liters = ${(baseValue * literToGallon).toFixed(3)} Gallons | ${baseValue} Gallons = ${(baseValue / literToGallon).toFixed(3)} Liters`
    massEl.textContent = `${baseValue} Kilograms = ${(baseValue * kiloToPound).toFixed(3)} Pounds | ${baseValue} Pounds = ${(baseValue / kiloToPound).toFixed(3)} Kilograms`
})