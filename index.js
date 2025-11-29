let btn = document.querySelector("#btn")
let box = document.querySelector("#box")
let s = null;
let a = null;
let gameInterval = null;
let gameRuning = false;
let direction = "right";
const boxWidth = box.clientWidth;
const boxHeight = box.clientHeight;

btn.addEventListener("click", () =>{
    if(!gameRuning){
    createSnake();
    newApple();
    gameInterval = setInterval(moveSnake, 100);
    gameRuning = true;
    btn.disabled = true;
    }
})
function createSnake(){
    s = document.createElement("canvas");
    s.classList.add("s-style");
    s.innerHTML = ""

    box.appendChild(s)
    
    return s
}

function newApple(){

    a = document.createElement("canvas");
    a.classList.add("a-style");
    a.innerHTML = ""
    const aSize = 12;

    const randomY = Math.random() * (boxHeight - aSize);
    const randomX = Math.random() * (boxWidth - aSize);

    a.style.left = `${randomX}px`;
    a.style.top = `${randomY}px`;


    box.appendChild(a);
    
    return a
}



// ejemplos



function moveSnake() {
    
    const currentLeft = parseInt(s.style.left) || 0;
    const currentTop = parseInt(s.style.top) || 0;
    const step = 15;  

    if (direction === "right") s.style.left = `${currentLeft + step}px`;
    if (direction === "left") s.style.left = `${currentLeft - step}px`;
    if (direction === "up") s.style.top = `${currentTop - step}px`;
    if (direction === "down") s.style.top = `${currentTop + step}px`;


      if (
        currentLeft < 0 || 
        currentTop < 0 || 
        currentLeft + s.clientWidth > boxWidth || 
        currentTop + s.clientHeight > boxHeight
    ) {
        gameOver();
    }
}


document.addEventListener("keydown", (e) => {
    if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
    }
    if (e.key === "ArrowRight" && direction !== "left") direction = "right";
    if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
    if (e.key === "ArrowUp" && direction !== "down") direction = "up";
    if (e.key === "ArrowDown" && direction !== "up") direction = "down";
    
});

clearInterval(gameInterval);
gameRuning = false;
btn.disabled = false;

let snakeBody = [s]; 

function gameOver(){
    clearInterval(gameInterval);
    gameRuning = false;
    btn.disabled = false;

    if(s && s.parentElement){
        s.remove();
        s = null;
    }
    if(a && a.parentElement){
        a.remove();
        a = null;
    }
    alert ("Game over");
}

