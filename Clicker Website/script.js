const button = document.getElementById("clickerButton");
const counter = document.getElementById("counter");
const sound = document.getElementById("clickSound");

let count = 0;

button.onclick = function () {
    count++;
    counter.textContent = count;

    sound.currentTime = 0;
    sound.play();
};

const clearBtn = document.getElementById("clearBtn");

clearBtn.onclick = function () {
    count = 0; 
    counter.textContent = count;

};