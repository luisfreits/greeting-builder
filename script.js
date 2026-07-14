"use strict"

function celsiusToFahrenheit(celsius){
    return ((celsius * (9/5))+32)
}

function fahrenheitToCelsius(fahrenheit){
    return (fahrenheit-32)*(5/9)
}

function formatTemperature(value, unit){
    return value + " " + unit
}