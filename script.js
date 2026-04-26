let userscore=0
let compscore=0

const choices=document.querySelectorAll(".choice")
const msg=document.querySelector("#msg")
//queryselectorAll ek nodelist return karega and ek nodelist pe hum forEach chala sakte hai

const userScorepara=document.querySelector("#user-score")
const compScorepara=document.querySelector("#comp-score")

//This way of programming in which for each task, we make a function to perform some operation i.e., to break down bigger task into smaller ones is called modularity.These functions can be reused and need not be  defined again and again.

const genCompchoice=()=>{
    const options=["rock","paper","scissors"]
    const randIdx=Math.floor(Math.random()*3)
    return options[randIdx]
}

const showWinner=(userWin, userchoice, compChoice)=>{
    if(userWin){
        userscore++
        userScorepara.innerText=userscore
        msg.innerText=`You won! Your ${userchoice} beats ${compChoice}.`
        msg.style.backgroundColor="green"
    }
    else{
        compscore++
        compScorepara.innerText=compscore
        msg.innerText=`You lose! ${compChoice} beats your ${userchoice}.`
        msg.style.backgroundColor="red"
    }
}

//A function to play the game and generate the result:-
const playGame=(userchoice)=>{
    console.log("user's choice: ",userchoice)
    //Generate computer's choice:-
    const compChoice=genCompchoice()

    if(userchoice===compChoice){
        //draw
        msg.innerText="The game was draw!"
        msg.style.backgroundColor="#183446"
    }
    else{
        let userWin=true
        if(userchoice==="rock"){
            if(compChoice=="paper"){
                userWin=false
            }
            else{
                userWin=true
            }
        }
        else if(compChoice==="paper"){
            if(compChoice=="scissors"){
                userWin=false
            }
            else{
                userWin=true
            }
        }
        else{
            if(compChoice=="rock"){
                userWin=false
            }
            else{
                userWin=true
            }
        }
        showWinner(userWin, userchoice, compChoice)
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        //To generate user's choice:-
        let userchoice=choice.getAttribute("id")
        playGame(userchoice)
    })
})