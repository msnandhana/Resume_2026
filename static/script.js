/* ==========================================
   RESUME BUILDER PRO
   CLEAN SCRIPT.JS
========================================== */


/* ==========================
   ADD SKILL
========================== */

function addSkill(){

    const container =
    document.getElementById("skills-container");


    const div =
    document.createElement("div");


    div.className="dynamic-field";


    div.innerHTML=`

    <input 
    type="text"
    name="skills"
    placeholder="Enter Skill">


    <button 
    type="button"
    onclick="removeField(this)">
    ✖
    </button>

    `;


    container.appendChild(div);

}




/* ==========================
   ADD EDUCATION
========================== */

function addEducation(){

    const container =
    document.getElementById("education-container");


    const div =
    document.createElement("div");


    div.className="dynamic-field";


    div.innerHTML=`

    <textarea
    name="education"
    rows="3"
    placeholder="Degree | College | Year">
    </textarea>


    <button
    type="button"
    onclick="removeField(this)">
    ✖
    </button>

    `;


    container.appendChild(div);

}





/* ==========================
   ADD EXPERIENCE
========================== */

function addExperience(){

    const container =
    document.getElementById("experience-container");


    const div =
    document.createElement("div");


    div.className="dynamic-field";


    div.innerHTML=`

    <textarea
    name="experience"
    rows="4"
    placeholder="Company | Role | Description">
    </textarea>


    <button
    type="button"
    onclick="removeField(this)">
    ✖
    </button>

    `;


    container.appendChild(div);

}






/* ==========================
   ADD PROJECT
========================== */

function addProject(){

    const container =
    document.getElementById("projects-container");


    const div =
    document.createElement("div");


    div.className="dynamic-field";


    div.innerHTML=`

    <textarea
    name="projects"
    rows="4"
    placeholder="Project Name | Description">
    </textarea>


    <button
    type="button"
    onclick="removeField(this)">
    ✖
    </button>

    `;


    container.appendChild(div);

}






/* ==========================
   REMOVE FIELD
========================== */


function removeField(button){

    button.parentElement.remove();

}







/* ==========================
   PHOTO PREVIEW
========================== */


const photoInput =
document.querySelector('input[name="photo"]');


if(photoInput){


photoInput.addEventListener(
"change",
function(){


const file=this.files[0];


if(!file)
return;



const reader=new FileReader();



reader.onload=function(e){


let preview=
document.getElementById(
"photo-preview"
);



if(!preview){


preview=
document.createElement("img");


preview.id="photo-preview";


photoInput.parentElement.appendChild(preview);

}



preview.src=e.target.result;


}



reader.readAsDataURL(file);


});


}









/* ==========================
   AI SUMMARY GENERATOR
========================== */


function generateSummary(){


const title =
document.querySelector(
'input[name="title"]'
).value;


const summary =
document.getElementById("summary");



if(title===""){


alert(
"Please enter Job Title first"
);


return;

}



summary.value =

`${title} with strong technical knowledge, problem-solving skills, and a passion for continuous learning. Dedicated to delivering quality work, adapting to new technologies, and contributing effectively to organizational success.`;


}








/* ==========================
   TEMPLATE SELECT
========================== */


function selectTemplate(type,element){


document.getElementById(
"template"
).value=type;



document.querySelectorAll(
".template-card"
)
.forEach(card=>{

card.classList.remove("active");

});



element.classList.add("active");


}









/* ==========================
   FORM VALIDATION
========================== */


function validateForm(){


let valid=true;


document.querySelectorAll(
"[required]"
)
.forEach(field=>{


if(field.value.trim()===""){


field.style.border=
"2px solid red";


valid=false;


}

else{


field.style.border="";


}


});



if(!valid){


alert(
"Please fill required fields"
);


}



return valid;


}




const form =
document.querySelector("form");



if(form){


form.addEventListener(
"submit",
function(e){


if(!validateForm()){


e.preventDefault();


}


});


}









/* ==========================
   DARK MODE
========================== */


function toggleDarkMode(){


document.body.classList.toggle(
"dark-mode"
);


localStorage.setItem(
"darkMode",
document.body.classList.contains(
"dark-mode"
)

);


}



window.onload=function(){


if(
localStorage.getItem("darkMode")
==="true"
){


document.body.classList.add(
"dark-mode"
);


}


};



/* ==========================
   PDF DOWNLOAD
========================== */

function downloadPDF(){


const element = document.getElementById("resume");

const button = document.querySelector(".download-area");


// Hide button before PDF

button.style.display="none";



const options = {

margin:0.3,

filename:"{{ data.name }}_Resume.pdf",

image:{
type:"jpeg",
quality:0.98
},

html2canvas:{
scale:2,
useCORS:true
},

jsPDF:{
unit:"in",
format:"a4",
orientation:"portrait"
}

};



html2pdf()

.set(options)

.from(element)

.save()

.then(()=>{


button.style.display="flex";


alert(
"Resume Download Successful ✅"
);


});


}