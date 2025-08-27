var guessnumber = document.getElementById("guessnumber")
var result = document.getElementById("result")
var score = document.getElementById("score")

var randomnumber = Math.floor(Math.random()*10)+1
var totalscore = 10

function check() {
    var enterednumber= Number(guessnumber.value)
    if (randomnumber == enterednumber) {
        console.log("Right")
        result.textContent = "You are Right 🎉"
        result.style.color= "green"
        alert("You won")
        
    }
     else {
        totalscore = totalscore - 1
        result.textContent = "You are Wrong ❌...Try again"
        result.style.color= "red"
        score.textContent = "Score:"+ totalscore
        
    }
     if (totalscore == 0) {
        result.textContent = "Game Over! The number was:" + randomnumber
        result.style.color = "black"
        alert("Game Over! The number was " + randomnumber)
    }
    
}

function reset() {
        randomnumber = Math.floor(Math.random() * 10) + 1
        totalscore = 10
        result.textContent = "You are Right/Wrong"
        result.style.color = "black"
        score.textContent = "Score: 10"
        guessnumber.value = ""
        
    
}