function parccountersec(){
    let a = document.querySelector(".counter-box1")
let b = document.querySelector(".counter-box2")
let c = document.querySelector(".counter-box3")
let firsth1 = 0
function startfirst(){
    let cl = setInterval(()=>{
        if(firsth1<25){
            firsth1++
       document.querySelector(".h1-one").textContent = firsth1
        }else{
            clearInterval(cl)
            a.style.marginLeft="400px"
            let second = 0
            function startsecond(){
               let cl2 = setInterval(()=>{
                  if(second<75){
                    second++
                  document.querySelector(".h1-two").textContent = second
                  }else{
                    clearInterval(cl2)
                    let third = 0
                    function startthird(){
                        let cl3 = setInterval(()=>{
                        if(third<100){
                            third++
                        document.querySelector(".h1-three").textContent = third
                        }else{
                            clearInterval(cl3)
                            c.style.marginLeft="-400px"
                            setTimeout(()=>{
                            a.style.scale="0"
                            b.style.scale="0"
                            c.style.scale="0"
                            a.style.rotate="360deg"
                            b.style.rotate="360deg"
                            c.style.rotate="360deg"
                            setTimeout(()=>{
                            let d = document.querySelector(".end-show-btn")
                            d.style.scale="1"
                            d.style.opacity="100"
                            d.style.rotate="360deg"
                            d.style.transition="0.9s"
                            d.addEventListener("click",()=>{
                                d.style.padding="22% 100%"
                                d.style.color="#000"
                                d.style.cursor="context-menu"
                               let e = document.querySelector("img")
                               setTimeout(()=>{
                               e.style.opacity="100"
                               e.style.visibility="visible"
                               e.style.height="81%"
                               e.style.transition="0.9s"
                               setTimeout(()=>{
                                let f = document.querySelector("header")
                                f.style.opacity="100"
                                f.style.visibility="visible"
                                f.style.marginTop="-580px"
                                f.style.transition="0.9s"
                                setTimeout(()=>{
                                    let g = document.querySelector(".heading")
                                    g.style.opacity="100"
                                    g.style.visibility="visible"
                                    g.style.scale="1"
                                    g.style.transition="0.8s"
                                    let h = document.querySelector(".paragraph")
                                    h.style.opacity="100"
                                    h.style.visibility="visible"
                                    h.style.scale="1"
                                    h.style.marginTop="-60px"
                                    h.style.transition="0.8s"
                                    let i = document.querySelector(".main-btn")
                                    i.style.opacity="100"
                                    i.style.visibility="visible"
                                    i.style.scale="1"
                                    i.style.transition="0.8s"
                                    i.addEventListener("mouseenter",()=>{
                                        i.style.padding="10px 40px"
                                        i.style.color="black"
                                    })
                                    i.addEventListener("mouseleave",()=>{
                                        i.style.backgroundColor="orange"
                                        i.style.padding="15px 40px"
                                        i.style.color="white"
                                    })
                                },1000)
                               },1000)
                               },1000)
                            })
                            },1000)
                            },1000)
                        }
                        },10)
                    }
                    startthird()
                  }
                },10)
            }
            startsecond()
        } 
    },10)
}
startfirst()
}
parccountersec() 