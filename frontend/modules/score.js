// =================================
// CRYPTO HUNTER CH SCORE ENGINE
// =================================


const projectsScore = [


{
name:"Monad",

funding:20,

backer:15,

developer:15,

community:10,

activity:15,

airdrop:20,

risk:3

},



{
name:"Berachain",

funding:19,

backer:14,

developer:15,

community:10,

activity:14,

airdrop:19,

risk:2

},



{
name:"Sui Ecosystem",

funding:18,

backer:13,

developer:14,

community:9,

activity:14,

airdrop:17,

risk:4

}


];



function calculateScore(project){


return (

project.funding +

project.backer +

project.developer +

project.community +

project.activity +

project.airdrop -

project.risk

);


}



function getRank(score){


if(score>=90){

return "🔥 MUST FARM";

}


if(score>=75){

return "⭐ HIGH PRIORITY";

}


if(score>=60){

return "🟢 WATCH";

}


return "⚠ LOW";

}




function loadScores(){


const container =
document.querySelector(
"#score-container"
);



if(!container)
return;



projectsScore.forEach(project=>{


let score =
calculateScore(project);



container.innerHTML += `


<div class="score-card">


<h3>

${project.name}

</h3>


<div class="big-score">

${score}/100

</div>


<div class="rank">

${getRank(score)}

</div>


<div class="breakdown">


Funding:
${project.funding}/20


<br>


Backer:
${project.backer}/15


<br>


Developer:
${project.developer}/15


</div>



<button>

View Analysis

</button>


</div>


`;


});


}



loadScores();
