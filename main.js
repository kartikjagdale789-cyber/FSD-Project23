loadData();

function loadData(){

let profile = JSON.parse(localStorage.getItem("profile"));

if(profile){

document.getElementById("name").innerText = profile.name;
document.getElementById("about").innerText = profile.about;

}

let skills = JSON.parse(localStorage.getItem("skills")) || [];

let skillsList = document.getElementById("skills");

skills.forEach(skill=>{
let li = document.createElement("li");
li.innerText = skill;
skillsList.appendChild(li);
});

let projects = JSON.parse(localStorage.getItem("projects")) || [];

let projectDiv = document.getElementById("projects");

projects.forEach(project=>{

projectDiv.innerHTML += `
<div class="project">
<h3>${project.title}</h3>
<p>${project.desc}</p>
</div>
`;

});

}

function toggleTheme(){
document.body.classList.toggle("light");
}

function downloadResume(){
window.print();
}
