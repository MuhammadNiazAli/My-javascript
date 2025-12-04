let btnRMF = document.querySelector("#removeF")
let stranger = document.querySelector("p")
let secp = document.querySelector(".sec-p")
let btn1 = document.querySelector(".add-btn-two")
let btn2 = document.querySelector(".add-btn-one")
let impty = 0

btn1.addEventListener("click",()=>{
 stranger.innerHTML = "Friend"
 stranger.style.color="green"
 btn1.style.backgroundColor="green"
})
btnRMF.addEventListener("click",()=>{
     stranger.innerHTML = "Stranger"
     stranger.style.color="black"
      btn1.style.backgroundColor="dodgerblue"
})

btn2.addEventListener("click",()=>{
    if(impty == 0){
        secp.innerHTML="Friend"
    secp.style.color="green"
    btn2.style.backgroundColor="#dddddd"
    btn2.style.color="red"
    btn2.innerHTML = "Remove Friend"
    impty = 1
    }else{
        btn2.style.backgroundColor="dodgerblue"
        btn2.style.color="white"
        btn2.innerHTML = "Add Friend"
        secp.innerHTML="Stranger"
    secp.style.color="black"
    btn2.style.backgroundColor="dodgerblue"
    impty = 0
    }
})


