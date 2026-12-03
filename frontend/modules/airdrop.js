// =================================
// CRYPTO HUNTER AIRDROP DATABASE
// =================================


const airdrops = [


{
name:"Monad",
chain:"Monad",
category:"Layer 1",
status:"Testnet",
funding:"$225M",
score:98,
risk:"Low",
cost:"Free"
},


{
name:"Berachain",
chain:"Berachain",
category:"Layer 1",
status:"Mainnet",
funding:"$142M",
score:96,
risk:"Low",
cost:"Gas Fee"
},


{
name:"Sui Ecosystem",
chain:"Sui",
category:"DeFi",
status:"Active",
funding:"$336M",
score:92,
risk:"Medium",
cost:"Low"
},


{
name:"Base Ecosystem",
chain:"Base",
category:"Layer 2",
status:"Active",
funding:"Coinbase",
score:94,
risk:"Low",
cost:"Gas Fee"
}


];



function loadAirdrops(){


const container =
document.querySelector(
"#airdrop-container"
);



if(!container)
return;



airdrops.forEach(project=>{


container.innerHTML += `


<div class="airdrop-card">


<h3>
${project.name}
</h3>


<p>
Chain:
${project.chain}
</p>


<p>
Category:
${project.category}
</p>


<div class="score">

${project.score}/100

</div>


<p>
Status:
${project.status}
</p>


<p>
Risk:
${project.risk}
</p>


<button>

Track Opportunity

</button>


</div>


`;


});


}


loadAirdrops();
