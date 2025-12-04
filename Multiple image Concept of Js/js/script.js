let arr = [
    {
        Dp:"https://images.unsplash.com/photo-1464863979621-258859e62245?q=80&w=1286&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",story:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        Dp:"https://images.unsplash.com/photo-1616683693445-77022fe0b528?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",story:"https://plus.unsplash.com/premium_photo-1683147819083-5af2161cb475?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        Dp:"https://images.unsplash.com/photo-1601288496920-b6154fe3626a?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",story:"https://images.unsplash.com/photo-1713284060723-5be78613225f?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        Dp:"https://images.unsplash.com/photo-1696607069078-3f65d5bc3b4f?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",story:"https://images.unsplash.com/photo-1535657823029-0fe64c7b8efb?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        Dp:"https://images.unsplash.com/photo-1623039497511-ff6a22f2aa86?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",story:"https://images.unsplash.com/photo-1623039497026-00af61471107?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        Dp:"https://images.unsplash.com/photo-1630255732364-a69ade0f0543?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",story:"https://images.unsplash.com/photo-1745750003747-208f11a152bb?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjIwfHxiZWF1dGlmdWwlMjB3b21hbnxlbnwwfHwwfHx8MA%3D%3D"
    },
]

let stroycontainer = document.querySelector(".stories-container")
let clutter = ""
arr.forEach(function(val,idx){
    clutter += ` <div class="story">
                    <img id="${idx}" src="${val.Dp}" alt="">
                </div>`
})
stroycontainer.innerHTML = clutter

stroycontainer.addEventListener("click",function(dets){
   let b = document.querySelector(".full-screen").style.display="block"
   document.querySelector(".full-screen").style.backgroundImage = `url(${arr[dets.target.id].story})`
   setTimeout(()=>{
    document.querySelector(".full-screen").style.display="none"
   },2000)
})