function makebubblepart(){
    let clutter = ""
for(let i = 1; i<=133;i++){
    let rn = Math.floor(Math.random()*10)
    clutter += `<div class="bubble">${rn}</div>`
}
document.querySelector(".pbtm").innerHTML = clutter
}
makebubblepart();

let timeval = 30;
function timestartpart(){
let cl = setInterval(()=>{
     if(timeval>0){
        timeval--;
     document.querySelector("#timeval").textContent = timeval
     }else{
        clearInterval(cl)
        document.querySelector(".pbtm").innerHTML =`<h1 class="Over">Game Over<h1> <h3>Your total Score is ${total}</h3>`;
     }
},1000)
}
timestartpart();

let hitMrandom = 0;

function hitstartpart(){
    hitMrandom = Math.floor(Math.random()*10)
    document.querySelector("#hitval").textContent = hitMrandom
}
hitstartpart()
let total = ""
let scoreval = 0
function scorestartpart(){
    scoreval += 10;
 total = document.querySelector("#scoreval").textContent = scoreval
}

document.querySelector(".pbtm").addEventListener("click",(dets)=>{
    let clickbubnum = Number(dets.target.textContent)
    if(clickbubnum === hitMrandom){
    scorestartpart()
    hitstartpart()
    makebubblepart()
    }
})