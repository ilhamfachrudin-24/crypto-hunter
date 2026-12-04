// =================================
// CRYPTO HUNTER WHALE TRACKER
// =================================


const whales = [


{
wallet:"0x8A7...92F",
chain:"Ethereum",
action:"BUY",
asset:"ETH",
amount:"850 ETH",
value:"$2.8M",
signal:"ACCUMULATION"
},


{
wallet:"7xKX...9mP",
chain:"Solana",
action:"BUY",
asset:"SOL",
amount:"45,000 SOL",
value:"$7.2M",
signal:"SMART MONEY"
},


{
wallet:"0x92D...77A",
chain:"Base",
action:"TRANSFER",
asset:"USDC",
amount:"5M USDC",
value:"$5M",
signal:"WHALE MOVE"
},


{
wallet:"T9F...88K",
chain:"Sui",
action:"BUY",
asset:"SUI",
amount:"200,000 SUI",
value:"$620K",
signal:"EARLY ENTRY"
}


];



function loadWhales(){


const container =
document.querySelector(
"#whale-container"
);



if(!container)
return;



whales.forEach(whale=>{


container.innerHTML += `


<div class="whale-card">


<h3>

🐋 ${whale.chain}

</h3>


<div class="whale-action">

${whale.action}

</div>


<p>

Wallet:

${whale.wallet}

</p>


<p>

Asset:

${whale.asset}

</p>


<p>

Amount:

${whale.amount}

</p>


<div class="whale-signal">

${whale.signal}

</div>



<button>

Track Wallet

</button>


</div>


`;


});


}



loadWhales();
