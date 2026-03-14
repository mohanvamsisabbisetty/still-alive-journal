let time = 60;
let alivePressed = false;

setInterval(function(){

const timer = document.getElementById("timer");
const textArea = document.getElementById("journal");

time--;

timer.innerText = "Next survival check in: " + time + " seconds";

if(time === 0){

if(!alivePressed){

let text = textArea.value;

document.getElementById("missedText").innerText = text;

document.getElementById("alertBox").style.display = "flex";

}

alivePressed = false;
time = 60;

}

},1000);


function stillAlive(){

alivePressed = true;

time = 60;

}


function closePopup(){

document.getElementById("alertBox").style.display = "none";

}


function saveJournal(){

fetch("/save",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
text:document.getElementById("journal").value
})
})

.then(res=>res.json())
.then(data=>{
alert(data.message)
})

}