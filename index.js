let homeDisplay = document.getElementById("score-1")
let guestDisplay = document.getElementById("score-2")
let homeScore = 0
let guestScore = 0

function addOneHome() {
    homeScore += 1
    homeDisplay.textContent = homeScore
}

function addTwoHome() {
    homeScore += 2
    homeDisplay.textContent = homeScore
}

function addThreeHome() {
    homeScore += 3
    homeDisplay.textContent = homeScore
}

function addOneGuest() {
    guestScore += 1
    guestDisplay.textContent = guestScore
}

function addTwoGuest() {
    guestScore += 2
    guestDisplay.textContent = guestScore
}

function addThreeGuest() {
    guestScore += 3
    guestDisplay.textContent = guestScore
}

function restart() {
    homeScore = 0
    guestScore = 0
    homeDisplay.textContent = 0
    guestDisplay.textContent = 0
}