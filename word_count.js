"use strict";

const inputElement = document.getElementById("input");
const outputElement = document.getElementById("output");
const clearButton = document.getElementById("clear");

const whiteSpacePattern = /[ 　(\n)]/g;

const countWords = function(e) {
    const input = inputElement.value.trim();
    if (input === "") {
        outputElement.textContent = "0 語"
        return;
    }
    outputElement.textContent = input.split(whiteSpacePattern).length + " 語";
};

const clearText = function(e) {
    inputElement.value = "";
    countWords(e);
}

inputElement.addEventListener("input", countWords);
clearButton.addEventListener("click", clearText);

countWords(null);