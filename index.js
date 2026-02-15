
const divs=document.querySelectorAll(".parent > div")

const nameski=prompt("Add you name");
const human=document.querySelector(".human");
human.innerHTML=nameski;


const gameboard= {

    board: ["", "", "", "", "", "","","",""],

}

const p1={
    name: "human",
    symbol:"X",
    score:0,

}

const p2={
    name: "computer",
    symbol:"O",
    score:0,
}


let crt=p1;
let gameOver=false;

const dialog=document.createElement("dialog");
dialog.classList.add("dialogski")
const body=document.querySelector("body");

divs.forEach((div,i) => {
    div.addEventListener("click",() => {
        if(gameOver) return;
    if(crt===p1 && div.innerHTML==="") {
        div.innerHTML=p1.symbol;
        gameboard.board[i]=p1.symbol;
if(winner(p1.symbol)){p1.score++;
 hs.innerHTML=p1.score;
    dialog.innerHTML=`${nameski} wins!`;
 body.append(dialog);   
 dialog.showModal();
 setTimeout(()=> {dialog.close();}, 1200)
 
 gameOver = true;
 
}

        swtiching();
    }
    })});



function swtiching(){
if(crt===p1) { 
    crt=p2; 
    playp2();
}else if(crt==p2){
    crt=p1; 
}
}



function playp2(){if(gameOver) return;
let nr;
do{
    nr=Math.floor(Math.random()*9);
}while(gameboard.board[nr]!=="");
divs[nr].textContent=p2.symbol;
gameboard.board[nr]=p2.symbol;
if(winner(p2.symbol)){p2.score++;
 cs.innerHTML=p2.score;
    dialog.innerHTML="computer wins";
 body.append(dialog);   
   dialog.showModal();
   setTimeout(()=> {dialog.close();}, 1200)
 gameOver = true;

}
crt=p1;
}



function winner(symbol){
const b=gameboard.board;

   const winCombos = [
        [0,1,2], [3,4,5], [6,7,8], // rows
        [0,3,6], [1,4,7], [2,5,8], // columns
        [0,4,8], [2,4,6]           // diagonals
    ];

for(let combo of winCombos){
    if(b[combo[0]]===symbol && b[combo[1]]===symbol && b[combo[2]]===symbol){
        return true;
    }
}
return false;

}


const hs= document.querySelector(".hs");

const cs= document.querySelector(".cs");

const restart=document.querySelector(".restart")


restart.addEventListener("click", function(){
    divs.forEach((div,i)=>{
        div.innerHTML=""
    })
    crt=p1;
gameOver=false;
gameboard.board = ["", "", "", "", "", "", "", "", ""];
})


const newgame=document.querySelector(".newgame");

newgame.addEventListener("click", function(){
divs.forEach((div,i)=>{
        div.innerHTML=""
    })
crt=p1;
gameOver=false;
gameboard.board = ["", "", "", "", "", "", "", "", ""];
p1.score=0;
p2.score=0;
cs.innerHTML=0;
hs.innerHTML=0;


})