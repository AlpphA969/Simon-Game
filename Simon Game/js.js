const red = document.getElementById('red');
const blue = document.getElementById('blue');
const green = document.getElementById('green');
const yellow = document.getElementById('yellow');
let intRecord = 0;
let record = document.getElementById('record');
let lvl = document.getElementById('lvl');
let pattern = [];
const colors = ["red" , "green" , "blue" , "yellow"];
let input = [];
function rrecord(x){
    if(x>=intRecord){
        intRecord = x;
        record.innerHTML = "Recrod: " + intRecord;
    }else{
        record.innerHTML = "Record: " + intRecord;
    }

}red.addEventListener('click' , function r(){
    input.push("red");
    red.style.transition ='all';
    red.style.transitionDuration = '0.5s';
    red.style.boxShadow = "30px 30px 120px 20px white inset";
    check();
    
})
red.addEventListener('mouseout' , function(){
    red.style = "none"
})



blue.addEventListener('click' , function(){
    blue.style.transition ='all';
    blue.style.transitionDuration = '0.5s';
    blue.style.boxShadow = "30px 30px 120px 20px white inset";
    input.push("blue");
    check();

    
})
blue.addEventListener('mouseout' , function(){
    blue.style = "none"
})


green.addEventListener('click' , function(){
    green.style.transition ='all';
    green.style.transitionDuration = '0.5s';
    green.style.boxShadow = "30px 30px 120px 20px white inset";
    input.push("green");
    check();

    
})
green.addEventListener('mouseout' , function(){
    green.style = "none"
})


yellow.addEventListener('click' , function(){
    yellow.style.transition ='all';
    yellow.style.transitionDuration = '0.5s';
    yellow.style.boxShadow = "30px 30px 120px 20px white inset";
    input.push("yellow");
    check();

    
})
yellow.addEventListener('mouseout' , function(){
    yellow.style.boxShadow = "none"
})
function disply(){
    console.log(intRecord);
    console.log(input);
    console.log(pattern);
    let random = Math.floor(Math.random() *4);
    pattern.push(colors[random]);
    rrecord(pattern.length);
    lvl.innerText = "level" + ":" + " "+ pattern.length;
    for(let i=0;i<pattern.length;i++){
        setTimeout(function(){
            if(pattern[i] =="blue"){
                blue.style.transition ='all';
                blue.style.transitionDuration = '0.1s';
                blue.style.boxShadow = "30px 30px 120px 20px white inset";
                setTimeout(() => {
                    blue.style = "none"
                },500);

            }
            if(pattern[i]=="red"){

                red.style.transition ='all';
                red.style.transitionDuration = '0.1s';
                red.style.boxShadow = "30px 30px 120px 20px white inset";
                setTimeout(() => {
                    red.style = "none"
                },500);            }
            if(pattern[i]=="green"){


                green.style.transition ='all';
                green.style.transitionDuration = '0.1s';
                green.style.boxShadow = "30px 30px 120px 20px white inset";
                setTimeout(() => {
                    green.style = "none"
                },500);
            }
            if(pattern[i]=="yellow"){

                yellow.style.transition ='all';
                yellow.style.transitionDuration = '0.1s';
                yellow.style.boxShadow = "30px 30px 120px 20px white inset";
                setTimeout(() => {
                    yellow.style = "none"
                },500);
            }

        },1600*i)
    }
    
}

function check() {
    for (let i = 0; i < input.length; i++) {
            if (input[i] !== pattern[i]) {
            record.innerText = "you lost";
            restart();
            break;
            }
    }
    if(pattern.length == input.length){
        input = [];
        setTimeout(disply,1000);
    }
  
}

function restart(){
    input = [];
    pattern = [];


}
disply();

