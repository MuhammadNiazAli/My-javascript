let box = document.querySelector(".decreasingTime_container")
let Reverseall = 0

box.addEventListener("click",()=>{
if(Reverseall==0){
    box.style.backgroundColor="white"
    box.style.color="black"
    box.style.rotate="360deg"
    box.style.transition="0.9s"
    box.style.width="100px"
    box.style.height="100px"
    box.style.marginLeft="495px"
    box.style.marginTop="250px"
    let T = 60;
    function TON(){
       let CT = setInterval(()=>{
            if(T>0){
                T--;
            document.querySelector(".settime_h1").textContent=T
            }
            else{
                clearInterval(CT)
            }
        },1000)
    }
    TON();
    Reverseall = 1
}
else{
    box.style.backgroundColor="black"
    box.style.color="white"
    box.style.rotate="-360deg"
    box.style.transition="0.9s"
    box.style.width="200px"
    box.style.height="200px"
    box.style.marginLeft="450px"
    box.style.marginTop="200px"
    let T = 60;
    function TON(){
       let CT = setInterval(()=>{
            if(T>0){
                T--;
            document.querySelector(".settime_h1").textContent=T
            }
            else{
                clearInterval(CT)
            }
        },1000)
    }
    TON();
    Reverseall =0
}
})