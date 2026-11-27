let gameSq = [];
let userSq = [];

let btns = ["pink","blue","yellow","purple"];

let started = false;
let level = 0;

let highScr = 0;

h3 = document.querySelector("h3");
h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (started == false){
        console.log("game started");
        started = true;
        setTimeout(levelUp,1000)
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}
function levelUp(){
    userSq = [];
    level ++;
    h2.innerText =`Game started : level ${level}`;

    let randIdx = Math.floor(Math.random()*3);
    let randClr = btns[randIdx];
    let randBtn = document.querySelector(`.${randClr}`);
    gameSq.push(randClr);
    gameFlash(randBtn);

}
function checkAns(idx){
    if(userSq[idx] === gameSq[idx]){
        if(userSq.length == gameSq.length){
            setTimeout(levelUp,1000)

        } 
    }else{
        h2.innerHTML = `Game over,Your score is : ${level} <br> press any key to start`;
        if (gameSq.length>highScr){
            highScr = gameSq.length;
            h3.innerText = `Highest score is: ${highScr}`
        }

        reset();
    }
}


function btnPress (){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    // console.log(userColor)
    userSq.push(userColor);
    // console.log(userSq)

    checkAns(userSq.length-1);

}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false ;
    gameSq = [];
    userSq = [];
    level = 0;
}