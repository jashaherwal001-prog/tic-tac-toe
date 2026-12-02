const gameCells=document.querySelectorAll('.cell');
const player1=document.querySelector('.player1');
const player2=document.querySelector('.player2');
const restart_btn=document.querySelector('.restartBtn');
const alertBox=document.querySelector('.alertBox');

//Making Variables
let current_player='X';
let  next_player='O';
let playerturn=current_player;
player1.textContent=`Player 1 :${current_player}`;
player2.textContent=`Player 2 :${next_player}`;

//function to start the game
const startGame= ()=>{
    gameCells.forEach((cell)=>{
        cell.addEventListener('click',handleclick)
    })
}
const handleclick= (e)=>{
     if(e.target.textContent === ""){
            e.target.innerText=playerturn;
            if (checkwin()){
                console.log(`${playerturn} is a winner`);
                let msg=`${playerturn} is a winner`;
                showAlert(msg)
                disablecells();
            }
            else if(checkTie()){
                console.log('Its a tie');
                let msg='Its a tie'
                showAlert(msg);
                disablecells();
            }
            else{
            changePlayerturn();
            showAlert(`Turn for player ${playerturn}`);
            }
            // e.target.innerText=playerturn;
            }
}
const changePlayerturn=()=>{
    if(playerturn === current_player){
        playerturn=next_player;
    }
    else{
        playerturn=current_player;
    }
    //for short hand we can use ternary operator as well
}
const checkTie= ()=>{
    let emptycell=0;
    gameCells.forEach(cells=>{
        if(cells.textContent === ''){
            emptycell++;
        }
    });
    return emptycell===0 && !checkwin();
}
//function to disable game board after tie and win
const disablecells=()=>{
    gameCells.forEach(cell =>{
        cell.removeEventListener('click',handleclick);
        cell.classList.add('disabled');
    })
}


//function check win
const checkwin=()=>{
    const winningCondition=
    [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6],
    ];
    for(let i=0 ; i<winningCondition.length ;i++){
        const [pos1,pos2,pos3]=winningCondition[i];
        if(gameCells[pos1].textContent!== '' 
            && gameCells[pos1].textContent === gameCells[pos2].textContent
             && gameCells[pos2].textContent === gameCells[pos3].textContent){
            return true;
        }
    }
    return false;
}
const restartGame=()=>{
    gameCells.forEach(cell=>{
        cell.textContent='';
        cell.classList.remove('disabled');
        startGame();
    })
};
const showAlert=(msg)=>{
    alertBox.textContent=msg;
    alertBox.style.display="block";
    setTimeout(() => {
            alertBox.style.display="none";
    }, 10000);
}
restart_btn.addEventListener('click',restartGame);
startGame();