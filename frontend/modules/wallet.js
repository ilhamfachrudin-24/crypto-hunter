// =================================
// CRYPTO HUNTER WALLET INTELLIGENCE
// =================================


const wallets = [

{
chain:"Ethereum",
address:"0xD467A1Acd174476dAA411C289C25AC50A6967775",
type:"EVM"
},


{
chain:"Solana",
address:"611eRXGHqUKHYpVKDAtMB1geBDqEoTnGPWjZtA2EHBTb",
type:"SOL"
},


{
chain:"BNB Chain",
address:"0xD467A1Acd174476dAA411C289C25AC50A6967775",
type:"EVM"
},


{
chain:"Polygon",
address:"0xD467A1Acd174476dAA411C289C25AC50A6967775",
type:"EVM"
},


{
chain:"Arbitrum",
address:"0xD467A1Acd174476dAA411C289C25AC50A6967775",
type:"EVM"
},


{
chain:"TRON",
address:"TFNDoJmK2x9RrnafnFURHSHPRHCgetAxTg",
type:"TRON"
}


];



function loadWallets(){


const container =
document.querySelector(
"#wallet-container"
);


if(!container)
return;



wallets.forEach(wallet=>{


container.innerHTML += `


<div class="wallet-card">


<h3>

${wallet.chain}

</h3>


<p>

Network:

${wallet.type}

</p>


<div class="address">

${wallet.address}

</div>



<div class="wallet-score">

Score:

92/100

</div>



<p class="status">

Airdrop Eligibility:
HIGH

</p>


<button>

Analyze Wallet

</button>


</div>


`;



});


}



loadWallets();
