let pointsHome = 0
let pointsGuest = 0
let gameOver = false;

let homeEl = document.getElementById("scoreHome")
let guestEl = document.getElementById("scoreGuest")
let matchpointshomeEl = document.getElementById("matchpointshome")
let matchpointsguestEl = document.getElementById("matchpointsguest")
let winnertextEl = document.getElementById("winnerText");


function p1Home() {
    if (gameOver) return;
    
    pointsHome += 1
    homeEl.innerText = pointsHome
    checkWin()
}

function p2Home() {
    if (gameOver) return;
    
    pointsHome += 2
    homeEl.innerText = pointsHome
    checkWin()
}

function p3Home() {
    if (gameOver) return;
    
    pointsHome += 3
    homeEl.innerText = pointsHome
    checkWin()
}

function p1Guest() {
    if (gameOver) return;
    
    pointsGuest += 1
    guestEl.innerText = pointsGuest
    checkWin()
}

function p2Guest() {
    if (gameOver) return;
    
    pointsGuest += 2
    guestEl.innerText = pointsGuest
    checkWin()
}

function p3Guest() {
    if (gameOver) return;
    
    pointsGuest += 3
    guestEl.innerText = pointsGuest
    checkWin()
}




function resetGame() {
    pointsHome = 0;
    pointsGuest = 0;

    homeEl.innerText = 0;
    guestEl.innerText = 0;

    matchpointshomeEl.innerText = 0;
    matchpointsguestEl.innerText = 0;
    
    gameOver = false;
    winnertextEl.innerText = "The Winner Team is:";
    
    
}



//Whole Matchpoints and Winner System
function checkWin() {
    
    if (pointsHome >= 15) {
        pointsHome = 0;
        pointsGuest = 0;
        homeEl.innerText = 0;
        guestEl.innerText = 0;
        matchpointshomeEl.innerText = Number(matchpointshomeEl.innerText || 0) + 1;
    }

    if (pointsGuest >= 15) {
        pointsHome = 0;
        pointsGuest = 0;
        homeEl.innerText = 0;
        guestEl.innerText = 0;
        matchpointsguestEl.innerText = Number(matchpointsguestEl.innerText || 0) + 1;
    }
    
    
    matchHome = matchpointshomeEl.innerText
    matchGuest = matchpointsguestEl.innerText
    if (matchHome >= 3) {
        winnertextEl.innerText += "HOME!";
        gameOver = true;
        return;
    }

    if (matchGuest >= 3) {
        winnertextEl.innerText += "GUEST!";
        gameOver = true;
        return;
    }
}