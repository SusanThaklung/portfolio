
let age = 18;

if (age >= 18) {
    console.log("u can vote");
}
else {
    console.log("u r under 18");
}



function greet(name) {
    console.log("Hello " + name);
}

greet("Susan");
greet("Nova");


function checkNumber(number) {

    if (number > 0) {
        return "Positive";
    }

    else if (number < 0) {
        return "Negative";
    }

    else {
        return "Zero";
    }
}

let result = checkNumber(10);

console.log(result);



const skills = ["HTML", "CSS", "JavaScript", "Node.js"];

console.log(skills);

console.log(skills[0]);

console.log(skills[skills.length - 1]);

console.log(skills.length);

skills.push("Git");

console.log(skills);



for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
}



let i = 0;

while (i < 5) {
    console.log(i);
    i++;
}



for (let skill of skills) {
    console.log("I know " + skill);
}



const projects = [
    {
        name: "NOVA",
        type: "AI Assistant",
        language: "Python",
        isComplete: false,
    },

    {
        name: "Calculator",
        type: "Web App",
        language: "JS",
        isComplete: true,
    },

    {
        name: "Piano",
        type: "Game",
        language: "JS",
        isComplete: false,
    }
];



for (let project of projects) {
    console.log(project.name + " - " + project.language);
}



const languages = projects.map(
    project => project.language
);

console.log(languages);



const projectInfo = projects.map(
    project => project.name + " - " + project.language
);

console.log(projectInfo);



const unfinishedProjects = projects.filter(
    project => project.isComplete === false
);

console.log(unfinishedProjects);



const languageProjects = projects.filter(
    project => project.language === "JS"
);

console.log(languageProjects);



const project = projects.find(
    project => project.name === "Piano"
);

console.log(project);



const hasCompleted = projects.some(
    project => project.isComplete === true
);

console.log(hasCompleted);



const allJS = projects.every(
    project => project.language === "JS"
);

console.log(allJS);



const student = {
    name: "Susan",
    age: 18,
    course: "BSc CSIT"
};



const { name, course } = student;

console.log(name);
console.log(course);


const [first, second, third] = skills;

console.log(first);
console.log(second);
console.log(third);



const newSkills = ["React", "Node.js"];

const allSkills = [...skills, ...newSkills];

console.log(allSkills);



const updatedStudent = {
    ...student,
    age: 19
};

console.log(updatedStudent);



function showNumbers(...numbers) {
    console.log(numbers);
}

showNumbers(10, 20, 30, 40, 50);



function addNumbers(...numbers) {

    let total = 0;

    for (let number of numbers) {
        total += number;
    }

    return total;
}

console.log(addNumbers(10, 20, 30));



function sum(...numbers) {

    let sum = 0;

    for (let number of numbers) {
        sum += number;
    }

    return sum;
}

console.log(sum(5, 10, 15, 20));



const title = document.getElementById("title");

title.textContent = "Susan's Portfolio";

title.classList.add("highlight");



const button = document.getElementById("changeBtn");

button.addEventListener("click", function() {

    document.body.classList.toggle("dark");

});



const form = document.getElementById("contactForm");

console.log("Form:", form);

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nameInput = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    console.log("Name:", nameInput);
    console.log("Email:", email);
    console.log("Message:", message);

});

const nameField = document.getElementById("name");

const preview = document.getElementById("preview");

nameField.addEventListener("input", function() {

    preview.textContent = "Hello " + nameField.value;

});

const addProject = document.getElementById("addProject");
const projectsSection = document.getElementById("projects");

addProject.addEventListener("click", function() {

    const newProject = document.createElement("article");

newProject.classList.add("project");

    newProject.innerHTML = `
        <h3>My New Project</h3>
        <p>This project was added using JavaScript.</p>
    `;

    projectsSection.appendChild(newProject);

    console.log("Project added!");

});

const projectBox = document.getElementById("projectBox");

console.log(projectBox.firstElementChild);
console.log(projectBox.lastElementChild);
console.log(projectBox.children);


const viewButton = document.getElementById("showBtn");

viewButton.addEventListener("click", function() {

    console.log("Loading...");

    setTimeout(() => {
        console.log("Project loaded!");
    }, 2000);

});

addProject.addEventListener("click", function() {

    console.log("BUTTON CLICKED!");

});

const myPromise = new Promise((resolve, reject) => {

    let age = 18;

    if (age >= 18) {
        resolve("You are allowed!");
    } else {
        reject("You are not allowed!");
    }

});

myPromise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });

    function welcome() {

    return new Promise(resolve => {

        setTimeout(() => {
            resolve("Welcome to Susan's Portfolio!");
        }, 3000);

    });

}

async function showWelcome() {

    const message = await welcome();

    console.log(message);

}

showWelcome();
