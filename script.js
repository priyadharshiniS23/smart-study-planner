let subjects = [];

function addSubject() {

let name = document.getElementById("subject").value;
let priority = parseFloat(document.getElementById("priority").value);
let days = parseFloat(document.getElementById("days").value);

let deadlineWeight = 1 / days;
let finalWeight = priority + deadlineWeight;

subjects.push({
name:name,
weight:finalWeight
});

alert("Subject Added");

}

function generatePlan(){

let totalHours = parseFloat(document.getElementById("hours").value);

let totalWeight = 0;

subjects.forEach(s => totalWeight += s.weight);

let result = document.getElementById("result");
result.innerHTML="";

subjects.forEach(s => {

let studyTime = (s.weight / totalWeight) * totalHours;

let li = document.createElement("li");
li.innerText = s.name + " : " + studyTime.toFixed(2) + " hours";

result.appendChild(li);

});

}