"use strict";

const okButton = document.getElementById('btn');
const resultParagraph = document.getElementById('result');

okButton.addEventListener('click', function () {
    let isUserReady = confirm("Are you ready?");
    console.log(isUserReady);
    resultParagraph.textContent = `User confirmation status: ${isUserReady}`;

    if (isUserReady) {
        alert("User Ready!.");
    } else {
        alert("Not Ready.");
    }
});

