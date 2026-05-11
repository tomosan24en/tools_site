"use strict";

const inputElement = document.getElementById("input");
const outputElement = document.getElementById("output");
const clearButton = document.getElementById("clear");
const copyButton = document.getElementById("copy");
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

inputElement.addEventListener("input", countLetters);
clearButton.addEventListener("click", clearText);
copyButton.addEventListener("click", copyText);
whiteSpaceCheckBox.addEventListener("change", countLetters);

countLetters(null);