// =================================
// CRYPTO HUNTER INTERACTION ENGINE
// =================================


// Wallet Button

const walletButtons = document.querySelectorAll(
".wallet-btn"
);


walletButtons.forEach(button=>{

button.addEventListener(
"click",
()=>{

button.innerHTML =
"Connecting...";


setTimeout(()=>{

button.innerHTML =
"Wallet Connected ✓";

button.style.background =
"#22c55e";

},1500);


});

});



// Hero Button Animation


const primaryButton =
document.querySelector(".primary");


if(primaryButton){

primaryButton.addEventListener(
"click",
()=>{

alert(
"Crypto Hunter Scanner Starting..."
);

});

}




// =================================
// Blockchain Core Mouse Effect
// =================================


const core =
document.querySelector(
".crypto-core"
);


if(core){


document.addEventListener(
"mousemove",
(e)=>{


const x =
(e.clientX / window.innerWidth -0.5)
*20;


const y =
(e.clientY / window.innerHeight -0.5)
*20;



core.style.transform =

`
rotateY(${x}deg)
rotateX(${-y}deg)
`;



});


}



// =================================
// Dynamic Counter Animation
// =================================


function animateCounter(
element,
target
){


let value=0;


const speed =
target / 100;



const timer =
setInterval(()=>{


value += speed;



if(value>=target){

value=target;

clearInterval(timer);

}



element.innerHTML =
Math.floor(value);


},20);



}



const counters =
document.querySelectorAll(
".card h2"
);



counters.forEach(counter=>{


const number =
parseInt(
counter.innerHTML
);


animateCounter(
counter,
number
);


});



// =================================
// Floating Network Particles
// =================================


function createParticle(){


const particle =
document.createElement(
"div"
);



particle.className =
"particle";



particle.style.left =
Math.random()*100+"%";


particle.style.top =
Math.random()*100+"%";



particle.style.animationDuration =

(3+
Math.random()*5)
+"s";



document
.querySelector(".background")
.appendChild(
particle
);



setTimeout(()=>{

particle.remove();

},8000);


}



setInterval(
createParticle,
300
);



// =================================
// Console Branding
// =================================


console.log(
`
🚀 CRYPTO HUNTER

Web3 Intelligence Platform

Hunt The Next Crypto Opportunity

`
);
