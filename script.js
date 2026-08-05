/* =====================================
   ANO, TARA! 
   SCRIPT.JS PART 1
   Navigation + Loading + Fullscreen
===================================== */


/* =========================
SCREEN CONTROL
========================= */

const screens = document.querySelectorAll(".screen");


function showScreen(id){

    screens.forEach(screen=>{

        screen.classList.remove("active");

    });


    const target = document.getElementById(id);

    if(target){

        target.classList.add("active");

    }

}



/* =========================
LOADING SCREEN
========================= */

let loadingProgress = 0;

const loader = setInterval(()=>{

    loadingProgress += 2;


    const bar = document.getElementById("loaderBar");

    const text = document.getElementById("loadingText");


    if(bar){

        bar.style.width = loadingProgress + "%";

    }


    if(text){

        text.textContent = 
        "Loading " + loadingProgress + "%";

    }


    if(loadingProgress >= 100){

        clearInterval(loader);

        showScreen("home");

    }


},40);



/* =========================
START BUTTON
========================= */

document.getElementById("startBtn").onclick = ()=>{

    showScreen("menu");

};



/* =========================
FULLSCREEN
========================= */

document.getElementById("fullscreenBtn").onclick = ()=>{


    if(!document.fullscreenElement){

        document.documentElement.requestFullscreen();

    }

    else{

        document.exitFullscreen();

    }


};




/* =========================
MENU NAVIGATION
========================= */

document.querySelectorAll(".menuCard").forEach(button=>{


    button.onclick = ()=>{


        const target = button.dataset.screen;


        if(target === "challenge"){


            openChallenge(button.dataset.type);


        }

        else{


            showScreen(target);


        }


    };


});





/* =========================
BACK BUTTONS
========================= */

document.querySelectorAll(".backButton").forEach(button=>{


    button.onclick = ()=>{


        showScreen("menu");


    };


});




/* =========================
BACKGROUND MUSIC
========================= */

const music = document.getElementById("bgMusic");


document.body.addEventListener("click",()=>{


    if(music){

        music.volume = 0.3;

        music.play().catch(()=>{});

    }


},{once:true});



console.log("ANO TARA JS PART 1 READY");

/* =====================================
   ANO, TARA!
   SCRIPT.JS PART 2
   Wheel + Challenge System
===================================== */


/* =========================
CHALLENGE DATA
========================= */

const challenges = {

dance:{

title:"💃 Gayahin ang Sayaw",

video:"assets/videos/dance.mp4",

description:
"Copy the dance moves shown in the video. The group with the best performance wins!"

},


act:{

title:"🎭 Act This Scene",

video:"assets/videos/act.mp4",

description:
"Act the scene creatively. Use teamwork and make the audience laugh!"

}

};



/* =========================
OPEN CHALLENGE
========================= */


function openChallenge(type){


let data = challenges[type];


if(!data) return;



document.getElementById("challengeTitle").textContent =
data.title;


document.getElementById("challengeInstructions").value =
data.description;



const video =
document.getElementById("challengeVideo");

video.src = data.video;

video.load();



resetTimer();


showScreen("challenge");


}




/* =========================
TREND CARDS
========================= */


document.querySelectorAll(".trendCard").forEach(card=>{


card.onclick = ()=>{


document.getElementById("challengeTitle").textContent =
"🔥 " + card.dataset.title;



document.getElementById("challengeInstructions").value =
card.dataset.description;



const video =
document.getElementById("challengeVideo");

video.src = card.dataset.video;

video.load();



resetTimer();



showScreen("challenge");


};


});




/* =========================
VIDEO REPLACEMENT
========================= */


const upload =
document.getElementById("videoUpload");


upload.onchange = ()=>{


const file = upload.files[0];


if(file){


const video =
document.getElementById("challengeVideo");


video.src =
URL.createObjectURL(file);


video.load();


}


};




/* =========================
SPIN WHEEL
========================= */


const wheel =
document.getElementById("wheelCircle");


const spinButton =
document.getElementById("spinWheel");


const wheelResult =
document.getElementById("wheelResult");



const wheelOptions=[

"trendMenu",

"challenge",

"challenge",

"scoreboard",

"surprise"

];



let rotation = 0;



spinButton.onclick = ()=>{


let random =
Math.floor(Math.random()*wheelOptions.length);



rotation += 1800 + Math.random()*500;


wheel.style.transform =
`rotate(${rotation}deg)`;



setTimeout(()=>{


let result = wheelOptions[random];



if(result==="challenge"){


openChallenge("dance");


}


else{


showScreen(result);


}



wheelResult.textContent =
"Result: " + result;



},4000);



};




/* =========================
RANDOM CHALLENGE
========================= */


document.getElementById("randomChallenge").onclick = ()=>{


const list = [

"dance",

"act"

];



const random =
list[Math.floor(Math.random()*list.length)];



openChallenge(random);


};



console.log("ANO TARA JS PART 2 READY");

/* =====================================
   ANO, TARA!
   SCRIPT.JS PART 3 FINAL
   Timer + Score + Winner
===================================== */


/* =========================
TIMER
========================= */

let timerInterval;

let timeLeft = 20;


const timerDisplay =
document.getElementById("challengeTimer");



function resetTimer(){

clearInterval(timerInterval);

timeLeft = 20;

if(timerDisplay){

timerDisplay.textContent = timeLeft;

}

}



function startTimer(){


clearInterval(timerInterval);


timeLeft = 20;


timerDisplay.textContent = timeLeft;



timerInterval = setInterval(()=>{


timeLeft--;


timerDisplay.textContent = timeLeft;



if(timeLeft <= 0){


clearInterval(timerInterval);


timerDisplay.textContent = "TIME!";


}



},1000);


}



document.getElementById("startTimer").onclick = ()=>{


startTimer();


};



document.getElementById("finishChallenge").onclick = ()=>{


clearInterval(timerInterval);


showScreen("scoreboard");


};





/* =========================
SCOREBOARD
========================= */


let scores = {

1:0,

2:0,

3:0

};



function updateScore(){


document.getElementById("score1").textContent =
scores[1];


document.getElementById("score2").textContent =
scores[2];


document.getElementById("score3").textContent =
scores[3];


}



document.querySelectorAll(".addPoint").forEach(button=>{


button.onclick = ()=>{


let team = button.dataset.team;


scores[team]++;


updateScore();


};


});



document.querySelectorAll(".minusPoint").forEach(button=>{


button.onclick = ()=>{


let team = button.dataset.team;


if(scores[team] > 0){

scores[team]--;

}


updateScore();


};


});



document.getElementById("resetScores").onclick = ()=>{


scores={

1:0,

2:0,

3:0

};


updateScore();


};





/* =========================
WINNER
========================= */


document.getElementById("showWinner").onclick = ()=>{


let winner = 1;


if(scores[2] > scores[winner]){

winner = 2;

}


if(scores[3] > scores[winner]){

winner = 3;

}



document.getElementById("winnerText").textContent =

"🏆 Group " + winner + " Wins!";



showScreen("winner");


};




document.getElementById("playAgain").onclick = ()=>{


showScreen("menu");


};






/* =========================
SURPRISE CHALLENGE
========================= */


const surpriseChallenges=[

"What is our subject teachers full name?....and yes even the middle name",

"Act like a famous character",

"The man who can't be moved...",

"Copy a viral trend.....jo ano ba?"

];



document.getElementById("surpriseBtn").onclick = ()=>{


let random = Math.floor(

Math.random()*surpriseChallenges.length

);



document.getElementById("surpriseResult").textContent =

surpriseChallenges[random];


};




updateScore();

resetTimer();


console.log("ANO TARA FULL GAME READY!");