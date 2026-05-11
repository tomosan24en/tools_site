"use strict";

const inputElement = document.getElementById("input");
const outputElement = document.getElementById("output");
const copyButton = document.getElementById("copy");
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


const copyText = function(e) {
    if (!navigator.clipboard) {
        alert("このブラウザはコピーに対応していません");
        return;
    }

    navigator.clipboard.writeText(inputElement.value).then(
        function() {alert("コピーしました")},
        function() {alert("コピーに失敗しました")},
    )
}

inputElement.addEventListener("input", countWords);
clearButton.addEventListener("click", clearText);
copyButton.addEventListener("click", copyText);

countWords(null);