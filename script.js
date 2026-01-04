//access elements
let buttons = document.querySelectorAll(".button");
let startBtn = document.querySelector("#start");
let pauseBtn = document.querySelector("#pause");
let stopBtn = document.querySelector("#stop");
let resetBtn = document.querySelector("#reset");

let minBox = document.querySelector("#min");
let secBox = document.querySelector("#seconds");
let msBox = document.querySelector("#miliseconds");

let min = 0;
let sec = 0;
let ms = 0;
let timer = null;

function displayTime()
{
    minBox.innerText = min < 10 ? "0"+min : min;
    secBox.innerText = sec < 10 ? "0"+sec : sec;
    msBox.innerText = ms < 10 ? "0"+ms : ms;
}

function startTimer(){
    if(timer !== null)
        return;
    timer = setInterval( () =>
    {
        ms++;

        if(ms === 100)
        {
            ms=0;
            sec++;
        }

        if(sec === 60)
        {
            sec=0;
            min++;
        }
        displayTime();
    })
};

buttons.forEach(button => {
    button.addEventListener("click",() =>
    {
        if(button.id === "start")
        {
            console.log("start button was clicked");
            startTimer();
        }
        else if(button.id === "pause")
        {
            console.log("pause button was clicked");
            clearInterval(timer);
            timer = null;
        }
        else if(button.id === "stop")
        {
            console.log("stop button was clicked");
            clearInterval(timer);
            timer = null;
        }
        else if(button.id === "reset")       
        {
            console.log("reset button was paused");
            clearInterval(timer);
            timer = null;
            min = 0;
            sec = 0;
            ms = 0;
            displayTime();
        }
    });
});
