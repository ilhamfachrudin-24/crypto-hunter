// =================================
// CRYPTO HUNTER QUEST MANAGER
// =================================


const quests = [


{
project:"Monad",

tasks:[
{
name:"Faucet Testnet",
done:true
},

{
name:"Bridge Token",
done:true
},

{
name:"Swap",
done:false
},

{
name:"Join Discord",
done:false
},

{
name:"Mint NFT",
done:false
}

]

},



{
project:"Berachain",

tasks:[

{
name:"Faucet",
done:true
},

{
name:"Swap",
done:false
},

{
name:"Provide Liquidity",
done:false
},

{
name:"Community Task",
done:true
}

]

}



];





function calculateProgress(tasks){


let completed =
tasks.filter(
task=>task.done
).length;



return Math.round(
(completed/tasks.length)*100
);


}




function loadQuest(){


const container =
document.querySelector(
"#quest-container"
);



if(!container)
return;



quests.forEach(quest=>{


let progress =
calculateProgress(
quest.tasks
);



let taskHTML="";



quest.tasks.forEach(task=>{


taskHTML += `


<div class="task">

${task.done ? "☑":"☐"}

${task.name}

</div>


`;


});



container.innerHTML += `


<div class="quest-card">


<h3>

${quest.project}

</h3>



<div class="progress">

${progress}%

</div>



<div>

${taskHTML}

</div>



<button>

Open Guide

</button>


</div>


`;


});


}



loadQuest();
