function addSkill(){

let container =
document.getElementById("skills-container");

let input =
document.createElement("input");

input.type = "text";
input.name = "skills";
input.placeholder = "Enter Skill";

container.appendChild(input);

}

function addSkill() {
    let container = document.getElementById("skills-container");

    let input = document.createElement("input");
    input.type = "text";
    input.name = "skills";
    input.placeholder = "Enter Skill";

    container.appendChild(input);
}

function addEducation() {
    let container = document.getElementById("education-container");

    let textarea = document.createElement("textarea");
    textarea.name = "education";
    textarea.rows = 3;
    textarea.placeholder = "Degree | College | Year";

    container.appendChild(textarea);
}

function addProject() {
    let container = document.getElementById("projects-container");

    let textarea = document.createElement("textarea");
    textarea.name = "projects";
    textarea.rows = 4;
    textarea.placeholder = "Project Name | Description";

    container.appendChild(textarea);
}

function addExperience() {

    let container =
    document.getElementById("experience-container");

    let textarea =
    document.createElement("textarea");

    textarea.name = "experience";
    textarea.rows = 4;
    textarea.placeholder =
    "Company | Role | Description";

    container.appendChild(textarea);
}

function downloadPDF() {

    const element =
    document.getElementById("resume-content");

    html2pdf(element, {

        margin: 5,

        filename: "Resume.pdf",

        image: {
            type: "jpeg",
            quality: 1
        },

        html2canvas: {
            scale: 3,
            useCORS: true
        },

        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        },

        pagebreak: {
            mode: ['avoid-all', 'css', 'legacy']
        }

    }).then(() => {

        alert("Resume Downloaded Successfully!");

    });

}