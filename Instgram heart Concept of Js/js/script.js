let images = document.querySelector("img")
let love = document.querySelector("i")
images.addEventListener("dblclick",()=>{
    love.style.scale=1.5
    setTimeout(()=>{
    love.style.scale=0
    },1000)
})