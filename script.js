const activities = [
{ name:"HTML Practice", desc:"Learn HTML basics", status:"Pending" },
{ name:"CSS Styling", desc:"Practice CSS layouts", status:"Pending" },
{ name:"JavaScript Basics", desc:"Learn JS fundamentals", status:"Pending" },
{ name:"Mini Project", desc:"Build small web app", status:"Pending" }
];

function showSection(section){
document.getElementById("home").style.display="none";
document.getElementById("activities").style.display="none";

document.getElementById(section).style.display="block";
}

function loadActivities(){

let list = document.getElementById("activityList");
list.innerHTML="";

activities.forEach((act,index)=>{

let div = document.createElement("div");
div.className="activity";

div.innerHTML=`
<h3>${act.name}</h3>
<p>${act.desc}</p>
<p>Status: <span class="${act.status==='Completed'?'completed':'pending'}">${act.status}</span></p>
<button class="completeBtn" onclick="completeActivity(${index})">Mark Completed</button>
`;

list.appendChild(div);

});

updateProgress();
}

function completeActivity(i){
activities[i].status="Completed";
loadActivities();
}

function updateProgress(){

let total = activities.length;
let completed = activities.filter(a=>a.status==="Completed").length;

document.getElementById("progress").innerText =
completed + " out of " + total + " activities completed";
}

loadActivities();