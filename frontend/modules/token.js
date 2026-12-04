// =================================
// CRYPTO HUNTER TOKEN HUNTER
// =================================


const tokens = [

{
name:"Monad",
symbol:"MON",
chain:"Monad",
category:"Layer 1",
trend:"🔥 Hot",
score:98
},


{
name:"Jupiter",
symbol:"JUP",
chain:"Solana",
category:"DeFi",
trend:"🚀 Growing",
score:94
},


{
name:"Hyperliquid",
symbol:"HYPE",
chain:"HyperEVM",
category:"DEX",
trend:"🔥 Hot",
score:96
},


{
name:"Sui",
symbol:"SUI",
chain:"Sui",
category:"Layer 1",
trend:"⭐ Strong",
score:91
}


];



function loadTokens(){


const container =
document.querySelector(
"#token-container"
);



if(!container)
return;



tokens.forEach(token=>{


container.innerHTML += `


<div class="token-card">


<h3>

${token.name}

</h3>


<h4>

${token.symbol}

</h4>


<p>

Chain:

${token.chain}

</p>


<p>

Category:

${token.category}

</p>


<div class="token-score">

${token.score}/100

</div>


<p>

${token.trend}

</p>


<button>

Analyze Token

</button>


</div>


`;



});


}



loadTokens();
