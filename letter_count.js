"use strict";

const inputElement = document.getElementById("input");
const outputElement = document.getElementById("output");
const clearButton = document.getElementById("clear");
const whiteSpaceCheckBox = document.getElementById("countWhiteSpace");

const whiteSpacePattern = /[ 　]/g;

const countLetters = function(e) {
    const countWhiteSpace = whiteSpaceCheckBox.checked;
    const input = (
        countWhiteSpace
        ? inputElement.value.replaceAll("\n", "")
        : inputElement.value.replaceAll("\n", "").replaceAll(whiteSpacePattern, "")
    );
    outputElement.textContent = input.length + " 文字";
};

const clearText = function(e) {
    inputElement.value = "";
    countLetters(e);
}

inputElement.addEventListener("input", countLetters);
clearButton.addEventListener("click", clearText);
whiteSpaceCheckBox.addEventListener("change", countLetters);

countLetters(null);