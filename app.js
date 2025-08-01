let boxes=document.querySelectorAll('.box');
let newgamebtn=document.querySelector('#reset-btn');
let msg=document.querySelector('#msg');
let restartbtn=document.querySelector('.restart');
let msgContainer=document.querySelector('.msg-container');
let drawContainer=document.querySelector('.draw-container');
let drawmsg=document.querySelector('#draw-msg');


let turnO=true ;
let WinnerPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO==true){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        
        box.disabled=true;
        checkWinner();
        

    });

});

const checkWinner=()=>{
    for(let pattern of WinnerPattern){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val!="" && pos2val!="" && pos3val!=""){

            if(pos1val==pos2val && pos2val==pos3val){
                
                shoWinner(pos1val);
            
            }
        }

    }
};
 const  disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
 }
 const  enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
 }
const shoWinner=(winner)=>{
    msg.innerText=`${winner} is the winner`;
    msgContainer.classList.remove("hide");
    disableboxes();

}

const resetgame=()=>{
    turnO=true;
    enableboxes();
    msgContainer.classList.add("hide");

}
newgamebtn.addEventListener("click",resetgame);
restartbtn.addEventListener("click",resetgame);



