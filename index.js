const inputEl = document.getElementById("input-el")
const btnEl = document.getElementById("btn-el")
let length = document.getElementById("length-el")
let volume = document.getElementById("volume-el")
let mass = document.getElementById("mass-el")

const metersToFeet = 3.28084
const feetToMeters = 0.3048
const litersToGallons = 0.264172
const gallonsToLiters = 3.785
const kilosToPounds = 2.20462
const poundsToKilos = 0.45359237

btnEl.addEventListener('click', function(){
    const num = Number(inputEl.value)
    length.textContent = `${num} Meters = ${(num * metersToFeet).toFixed(2)} Feet | ${num} Feet = ${(num * feetToMeters).toFixed(2)} Meters`
    volume.textContent = `${num} Liters = ${(num * litersToGallons).toFixed(2)} Gallons | ${num} Gallons = ${(num * gallonsToLiters).toFixed(2)} Liters`
    mass.textContent = `${num} Kilograms = ${(num * kilosToPounds).toFixed(2)} Pounds | ${num} Pounds = ${(num * poundsToKilos).toFixed(2)} Kilograms`
})