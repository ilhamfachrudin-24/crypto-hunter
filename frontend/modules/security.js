// =================================
// CRYPTO HUNTER SECURITY SCANNER
// =================================


const securityProjects = [


{
name:"Monad",
score:96,
risk:"LOW",
contract:"Verified",
website:"Verified",
community:"Strong"
},


{
name:"Berachain",
score:94,
risk:"LOW",
contract:"Verified",
website:"Verified",
community:"Strong"
},


{
name:"Unknown Token",
score:42,
risk:"HIGH",
contract:"Unknown",
website:"Suspicious",
community:"Weak"
}


];



function loadSecurity(){


const container =
document.querySelector(
"#security-container"
);



if(!container)
return;



securityProjects.forEach(project=>{


container.innerHTML += `


<div class="security-card">


<h3>

${project.name}

</h3>


<div class="security-score">

${project.score}/100

</div>


<p>

Risk:

${project.risk}

</p>


<p>

Contract:

${project.contract}

</p>


<p>

Website:

${project.website}

</p>


<p>

Community:

${project.community}

</p>


<button>

Full Report

</button>


</div>


`;



});


}



loadSecurity();
