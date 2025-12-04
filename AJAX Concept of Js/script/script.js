function loaddata(){
    let xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function(){
        if(this.readyState==4 && this.status==200){
        document.querySelector("#main").innerHTML = this.responseText
        }
    }
        xhttp.open('GET',"index2.html",true);
        xhttp.send();
}

function loaddata2(){
    let xhttp2 = new XMLHttpRequest();
    xhttp2.onreadystatechange = function(){
        if(this.readyState==4 && this.status==200){
            document.querySelector("#about").innerHTML = this.responseText
        }
    }
    xhttp2.open('GET',"index3.html",true);
    xhttp2.send();
}

function loaddata3(){
    let xhttp3 = new XMLHttpRequest();
    xhttp3.onreadystatechange = function(){
        if(this.readyState==4 && this.status==200){
            document.querySelector("header").innerHTML = this.responseText
        }
    }
    xhttp3.open('GET',"index4.html",true);
    xhttp3.send();
    document.querySelector("body").style.overflowY="hidden"
}

function loaddata4(){
    let xhttp4 = new XMLHttpRequest();
    xhttp4.onreadystatechange =  function(){
        if(this.readyState==4 && this.status==200){
            document.querySelector("header").innerHTML = this.responseText
        }
    }
    xhttp4.open('GET',"index5.html",true);
    xhttp4.send();
    document.querySelector("body").style.overflowY="visible"
}
