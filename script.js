let userscore=document.querySelector("#user-score");
let compscore=document.querySelector("#comp-score");;

let us=0;
let cs=0;

let userchoice=0;
let computerchoice=0;

let winmsg=document.querySelector("#msg");

let reset=document.querySelector(".reset");

const choices=document.querySelectorAll(".choice");

const generateCompChoice=()=>{
    let opts=["rock","paper","scissors"];
    let idx=Math.floor(Math.random()*3);
    return opts[idx];
}

const verifyWin=(userchoice,computerchoice)=>{
    if(userchoice==="rock" && computerchoice=="scissors" || userchoice==="paper" && computerchoice=="rock" || userchoice==="scissors" && computerchoice=="paper"){
        winmsg.innerText=`You Won😎 (${userchoice} beats ${computerchoice})`;
        winmsg.style.backgroundColor="rgba(0,255,0,0.9)";
        us=us+1;
        userscore.innerText=us;
    }else if(userchoice===computerchoice){
        winmsg.innerText=`Draw🫱🏻‍🫲🏾 (${userchoice} equals ${computerchoice})`;
        winmsg.style.backgroundColor="rgba(255, 213, 0, 1)";
    }
    else{
        cs=cs+1;
        compscore.innerText=cs;
        winmsg.style.backgroundColor="rgba(255,0,0,0.9)";
        winmsg.innerText=`Computer Won🥲 (${computerchoice} beats ${userchoice})`;
    }
}

const playGame = (userchoice)=>{
    console.log("User Choice is",userchoice);
    // comp choice
    computerchoice=generateCompChoice();
    console.log("Computer Choice is",computerchoice);
    verifyWin(userchoice,computerchoice);

}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        userchoice=choice.getAttribute("id");
        playGame(userchoice);
    })
})

reset.addEventListener("click",()=>{
    us=0;
    cs=0;
    userscore.innerText=0;
    compscore.innerText=0;
    winmsg.innerText="Play your move";
    winmsg.style.backgroundColor="rgba(255,255,255,1)";
})