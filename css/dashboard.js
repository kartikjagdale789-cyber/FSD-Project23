function saveProfile(){

let name = document.getElementById("nameInput").value;
let about = document.getElementById("aboutInput").value;

localStorage.setItem("profile", JSON.stringify({
name,
about
}));

alert("Saved");
}

function addSkill(){

let skill = document.getElementById("skillInput").value;

let skills = JSON.parse(localStorage.getItem("skills")) || [];

skills.push(skill);

localStorage.setItem("skills", JSON.stringify(skills));

alert("Skill added");

}

function addProject(){

let title = document.getElementById("projectTitle").value;
let desc = document.getElementById("projectDesc").value;

let projects = JSON.parse(localStorage.getItem("projects")) || [];

projects.push({title, desc});

localStorage.setItem("projects", JSON.stringify(projects));

alert("Project added");

}
