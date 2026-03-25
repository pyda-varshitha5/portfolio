/* -------- LANDING PAGE -------- */

function showMenu(){
let menu=document.getElementById("menu")
if(menu) menu.classList.remove("hidden")
}


/* -------- CHAT ASSISTANT -------- */
function addMessage(text,type,id=""){

let chat=document.getElementById("chatbox")

chat.innerHTML+=`
<div class="message ${type}" id="${id}">
<div class="bubble">${text}</div>
</div>
`

chat.scrollTop=chat.scrollHeight
}


function updateMessage(id,text){

let msg=document.getElementById(id)

if(msg){
msg.innerHTML=`<div class="bubble">${text}</div>`
}
}

async function send(){

let input=document.getElementById("msg")
let msg=input.value.trim()

if(msg==="") return

input.value=""

addMessage(msg,"user")

let id="msg"+Date.now()

addMessage("Typing...","bot",id)

try{

let response = await fetch(
"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyCCLMyiQDCca5We6BAo0_JkIxTgHYUn0NI",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
contents:[{parts:[{text:msg}]}]
})
})

let data=await response.json()

let reply="No response"

if(data && data.candidates){
reply=data.candidates[0].content.parts[0].text
}

updateMessage(id,reply)

}catch(error){

// 🔥 fallback (so you always see output)
updateMessage(id,"⚠️ AI not responding. Check API key or internet.")

}

}
/* -------- YOUTUBE SKILL SUGGESTION -------- */

function findVideos(){

let skill=document.getElementById("skill").value

let container=document.getElementById("videos")

if(skill===""){
container.innerHTML="Enter a skill first!"
return
}

container.innerHTML=""

// Generate multiple video links
let topics=[
"full course",
"beginner tutorial",
"projects",
"interview questions",
"advanced concepts"
]

topics.forEach(topic=>{

container.innerHTML+=`

<div class="video-card">
<h3>${skill} - ${topic}</h3>

<a href="https://www.youtube.com/results?search_query=${skill}+${topic}" target="_blank">
▶ Watch on YouTube
</a>

</div>

`

})

}


/* -------- LEETCODE QUESTIONS -------- */

function show(level){

let list=document.getElementById("list")

if(level=="beginner"){
list.innerHTML=
"<li>Two Sum</li><li>Reverse String</li><li>Binary Search</li>"
}

if(level=="medium"){
list.innerHTML=
"<li>Add Two Numbers</li><li>3Sum</li><li>Longest Substring</li>"
}

if(level=="hard"){
list.innerHTML=
"<li>Merge K Sorted Lists</li><li>Median of Two Arrays</li>"
}

}


/* -------- PORTFOLIO BUILDER -------- */

function generatePortfolio(){

let data={

name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
location:document.getElementById("location").value,

summary:document.getElementById("summary").value,
skills:document.getElementById("skills").value,

college:document.getElementById("college").value,
degree:document.getElementById("degree").value,
year:document.getElementById("year").value,

project1:document.getElementById("project1").value,
desc1:document.getElementById("desc1").value,

project2:document.getElementById("project2").value,
desc2:document.getElementById("desc2").value,

certs:document.getElementById("certs").value,
experience:document.getElementById("experience").value,
hackathons:document.getElementById("hackathons").value,
achievements:document.getElementById("achievements").value,

github:document.getElementById("github").value,
linkedin:document.getElementById("linkedin").value

}

localStorage.setItem("portfolio",JSON.stringify(data))

window.location="portfolio-view.html"

}


/* -------- RESUME BUILDER -------- */

function saveResume(){

let data={

name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
address:document.getElementById("address").value,

objective:document.getElementById("objective").value,

school10:document.getElementById("school10").value,
year10:document.getElementById("year10").value,
marks10:document.getElementById("marks10").value,

school12:document.getElementById("school12").value,
year12:document.getElementById("year12").value,
marks12:document.getElementById("marks12").value,

college:document.getElementById("college").value,
degree:document.getElementById("degree").value,
yearGrad:document.getElementById("yearGrad").value,

skills:document.getElementById("skills").value,
projects:document.getElementById("projects").value,
certs:document.getElementById("certs").value,
exp:document.getElementById("exp").value,
refs:document.getElementById("refs").value

}

localStorage.setItem("resumeData",JSON.stringify(data))

window.location="resume-theme.html"

}


/* -------- TEMPLATE THEME -------- */

function chooseTheme(theme){

localStorage.setItem("theme",theme)

window.location="resume-template.html"

}


/* -------- TEMPLATE DISPLAY -------- */

window.onload=function(){

let container=document.getElementById("templateContainer")

if(!container) return

let theme=localStorage.getItem("theme")

if(theme=="light"){

container.innerHTML=

`<div class="template light" onclick="openTemplate('light1')">Light Template 1</div>
<div class="template light" onclick="openTemplate('light2')">Light Template 2</div>`

}

if(theme=="dark"){

container.innerHTML=

`<div class="template dark" onclick="openTemplate('dark1')">Dark Template 1</div>
<div class="template dark" onclick="openTemplate('dark2')">Dark Template 2</div>
<div class="template dark" onclick="openTemplate('dark3')">Dark Template 3</div>
<div class="template dark" onclick="openTemplate('dark4')">Dark Template 4</div>`

}

}


/* -------- OPEN TEMPLATE -------- */

function openTemplate(template){

localStorage.setItem("template",template)

window.location="resume-result.html"

}


/* -------- GENERATE RESUME -------- */

if(document.getElementById("resumeContainer")){

let data=JSON.parse(localStorage.getItem("resumeData"))
let template=localStorage.getItem("template")

let container=document.getElementById("resumeContainer")

container.className=template

container.innerHTML=

`<h1>${data.name}</h1>
<p>${data.email} | ${data.phone}</p>

<h2>Objective</h2>
<p>${data.objective}</p>

<h2>Education</h2>
<p>10th: ${data.school10} (${data.year10}) ${data.marks10}</p>
<p>12th: ${data.school12} (${data.year12}) ${data.marks12}</p>
<p>${data.degree}, ${data.college} (${data.yearGrad})</p>

<h2>Skills</h2>
<p>${data.skills}</p>

<h2>Projects</h2>
<p>${data.projects}</p>

<h2>Certifications</h2>
<p>${data.certs}</p>

<h2>Experience</h2>
<p>${data.exp}</p>

<h2>References</h2>
<p>${data.refs}</p>`

}
/* SAVE RESUME DATA */

function saveResume(){

let data={

name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
address:document.getElementById("address").value,

objective:document.getElementById("objective").value,

school10:document.getElementById("school10").value,
year10:document.getElementById("year10").value,
marks10:document.getElementById("marks10").value,

school12:document.getElementById("school12").value,
year12:document.getElementById("year12").value,
marks12:document.getElementById("marks12").value,

college:document.getElementById("college").value,
degree:document.getElementById("degree").value,
yearGrad:document.getElementById("yearGrad").value,

skills:document.getElementById("skills").value,
projects:document.getElementById("projects").value,
certs:document.getElementById("certs").value,
exp:document.getElementById("exp").value,
refs:document.getElementById("refs").value

}

localStorage.setItem("resumeData",JSON.stringify(data))

window.location="template-select.html"

}


/* SELECT LIGHT OR DARK */

function chooseTheme(theme){

localStorage.setItem("theme",theme)

window.location="resume-templates.html"

}


/* LOAD TEMPLATES */

window.onload=function(){

let container=document.getElementById("templateContainer")

if(!container) return

let theme=localStorage.getItem("theme")

if(theme=="light"){

container.innerHTML=`

<div class="template light" onclick="openTemplate('light1')">Light Template 1</div>
<div class="template light" onclick="openTemplate('light2')">Light Template 2</div>

`

}

if(theme=="dark"){

container.innerHTML=`

<div class="template dark" onclick="openTemplate('dark1')">Dark Template 1</div>
<div class="template dark" onclick="openTemplate('dark2')">Dark Template 2</div>
<div class="template dark" onclick="openTemplate('dark3')">Dark Template 3</div>
<div class="template dark" onclick="openTemplate('dark4')">Dark Template 4</div>

`

}

}


/* SELECT TEMPLATE */

function openTemplate(template){

localStorage.setItem("template",template)

window.location="resume-view.html"

}


/* DISPLAY RESUME */

if(document.getElementById("resumeContainer")){

let data=JSON.parse(localStorage.getItem("resumeData"))

let template=localStorage.getItem("template")

let container=document.getElementById("resumeContainer")

container.className=template

container.innerHTML=`

<h1>${data.name}</h1>
<p>${data.email} | ${data.phone}</p>

<h2>Career Objective</h2>
<p>${data.objective}</p>

<h2>Education</h2>
<p>10th: ${data.school10} (${data.year10}) ${data.marks10}</p>
<p>12th: ${data.school12} (${data.year12}) ${data.marks12}</p>
<p>${data.degree}, ${data.college} (${data.yearGrad})</p>

<h2>Skills</h2>
<p>${data.skills}</p>

<h2>Projects</h2>
<p>${data.projects}</p>

<h2>Certifications</h2>
<p>${data.certs}</p>

<h2>Experience</h2>
<p>${data.exp}</p>

<h2>References</h2>
<p>${data.refs}</p>

`

}
/* SAVE RESUME */

function saveResume(){

let data={

name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
address:document.getElementById("address").value,

objective:document.getElementById("objective").value,

school10:document.getElementById("school10").value,
year10:document.getElementById("year10").value,
marks10:document.getElementById("marks10").value,

school12:document.getElementById("school12").value,
year12:document.getElementById("year12").value,
marks12:document.getElementById("marks12").value,

college:document.getElementById("college").value,
degree:document.getElementById("degree").value,
yearGrad:document.getElementById("yearGrad").value,

skills:document.getElementById("skills").value,
projects:document.getElementById("projects").value,
certs:document.getElementById("certs").value,
exp:document.getElementById("exp").value,
refs:document.getElementById("refs").value

}

localStorage.setItem("resumeData",JSON.stringify(data))

window.location="template-select.html"

}


/* SELECT TEMPLATE */

function openTemplate(template){

localStorage.setItem("template",template)

window.location="resume-view.html"

}


/* DISPLAY RESUME */

if(document.getElementById("resumeContainer")){

let data=JSON.parse(localStorage.getItem("resumeData"))
let template=localStorage.getItem("template")

let container=document.getElementById("resumeContainer")

container.className=template

container.innerHTML=`

<h1>${data.name}</h1>
<p>${data.email} | ${data.phone}</p>

<h2>Career Objective</h2>
<p>${data.objective}</p>

<h2>Education</h2>
<p>10th: ${data.school10} (${data.year10}) ${data.marks10}</p>
<p>12th: ${data.school12} (${data.year12}) ${data.marks12}</p>
<p>${data.degree}, ${data.college} (${data.yearGrad})</p>

<h2>Skills</h2>
<p>${data.skills}</p>

<h2>Projects</h2>
<p>${data.projects}</p>

<h2>Certifications</h2>
<p>${data.certs}</p>

<h2>Experience</h2>
<p>${data.exp}</p>

<h2>References</h2>
<p>${data.refs}</p>

`

}

function addHackathon(){

let name=document.getElementById("name").value
let date=document.getElementById("date").value
let team=document.getElementById("team").value
let members=document.getElementById("members").value
let cert=document.getElementById("certificate").files[0]

let error=document.getElementById("error")

// ❌ CHECK CERTIFICATE
if(!cert){
error.innerText="⚠️ Certificate is required!"
return
}

error.innerText=""

// Convert file to URL
let certURL=URL.createObjectURL(cert)

// Create object
let hack={name,date,team,members,certURL}

// Save in localStorage
let list=JSON.parse(localStorage.getItem("hackathons")) || []
list.push(hack)
localStorage.setItem("hackathons",JSON.stringify(list))

displayHackathons()

// Clear form
document.getElementById("name").value=""
document.getElementById("date").value=""
document.getElementById("team").value=""
document.getElementById("members").value=""
document.getElementById("certificate").value=""

}


// DISPLAY

function displayHackathons(){

let container=document.getElementById("hackList")

if(!container) return

let list=JSON.parse(localStorage.getItem("hackathons")) || []

container.innerHTML=""

list.forEach(h=>{

container.innerHTML+=`

<div class="hack-card">

<h3>${h.name}</h3>
<p><b>Date:</b> ${h.date}</p>
<p><b>Team:</b> ${h.team}</p>
<p><b>Members:</b> ${h.members}</p>

<a href="${h.certURL}" target="_blank">📄 View Certificate</a>

</div>

`

})

}

// LOAD ON PAGE
displayHackathons()

function uploadCert(){

let title=document.getElementById("title").value
let desc=document.getElementById("desc").value
let file=document.getElementById("certFile").files[0]

let error=document.getElementById("error")

// VALIDATION
if(!title || !desc || !file){
error.innerText="⚠️ Please fill all fields and upload certificate!"
return
}

error.innerText=""

// Convert file to URL
let fileURL=URL.createObjectURL(file)

// Save data
let cert={title,desc,fileURL}

let list=JSON.parse(localStorage.getItem("certifications")) || []
list.push(cert)

localStorage.setItem("certifications",JSON.stringify(list))

displayCerts()

// CLEAR FORM
document.getElementById("title").value=""
document.getElementById("desc").value=""
document.getElementById("certFile").value=""

}


/* DISPLAY CERTIFICATIONS */

function displayCerts(){

let container=document.getElementById("certList")

if(!container) return

let list=JSON.parse(localStorage.getItem("certifications")) || []

container.innerHTML=""

list.forEach(c=>{

container.innerHTML+=`

<div class="cert-card">

<h3>${c.title}</h3>
<p>${c.desc}</p>

<a href="${c.fileURL}" target="_blank">📄 View Certificate</a>

</div>

`

})

}

// LOAD ON PAGE
displayCerts()





function loadAdmin(){

/* ---------- HACKATHONS ---------- */

let hackDiv=document.getElementById("adminHack")
let hacks=JSON.parse(localStorage.getItem("hackathons")) || []

hackDiv.innerHTML=""

if(hacks.length===0){
hackDiv.innerHTML="<p>No Hackathons</p>"
}else{

hacks.forEach((h,i)=>{
hackDiv.innerHTML+=`
<div class="admin-card">
<h3>${h.name}</h3>
<p>${h.date}</p>
<p>${h.team}</p>
<p>${h.members}</p>

<button class="delete-btn" onclick="deleteHack(${i})">Delete</button>
</div>
`
})
}


/* ---------- CERTIFICATIONS ---------- */

let certDiv=document.getElementById("adminCert")
let certs=JSON.parse(localStorage.getItem("certifications")) || []

certDiv.innerHTML=""

if(certs.length===0){
certDiv.innerHTML="<p>No Certifications</p>"
}else{

certs.forEach((c,i)=>{
certDiv.innerHTML+=`
<div class="admin-card">
<h3>${c.title}</h3>
<p>${c.desc}</p>

<button class="delete-btn" onclick="deleteCert(${i})">Delete</button>
</div>
`
})
}


/* ---------- LEETCODE ---------- */

let codeDiv=document.getElementById("adminCode")
let solved=JSON.parse(localStorage.getItem("leetcode")) || []

codeDiv.innerHTML=`
<div class="admin-card">
<h3>Problems Solved</h3>
<p>Total: ${solved.length}</p>
<button class="delete-btn" onclick="clearLeetcode()">Clear</button>
</div>
`


/* ---------- PORTFOLIO ---------- */

let portfolioDiv=document.getElementById("adminPortfolio")
let p=JSON.parse(localStorage.getItem("portfolio"))

if(!p){
portfolioDiv.innerHTML="<p>No Portfolio</p>"
}else{

portfolioDiv.innerHTML=`
<h1>${p.name}</h1>
<p>${p.email}</p>

<h2>Skills</h2>
<p>${p.skills}</p>

<button class="delete-btn" onclick="deletePortfolio()">Delete</button>
`
}


/* ---------- RESUME ---------- */

let resumeDiv=document.getElementById("adminResume")
let r=JSON.parse(localStorage.getItem("resumeData"))

if(!r){
resumeDiv.innerHTML="<p>No Resume</p>"
}else{

resumeDiv.innerHTML=`
<h1>${r.name}</h1>
<p>${r.email}</p>

<h2>Skills</h2>
<p>${r.skills}</p>

<button class="delete-btn" onclick="deleteResume()">Delete</button>
`
}

}


/* ---------- DELETE FUNCTIONS ---------- */

function deleteHack(i){

let hacks=JSON.parse(localStorage.getItem("hackathons")) || []
hacks.splice(i,1)
localStorage.setItem("hackathons",JSON.stringify(hacks))

loadAdmin()
}


function deleteCert(i){

let certs=JSON.parse(localStorage.getItem("certifications")) || []
certs.splice(i,1)
localStorage.setItem("certifications",JSON.stringify(certs))

loadAdmin()
}


function deletePortfolio(){

localStorage.removeItem("portfolio")
loadAdmin()
}


function deleteResume(){

localStorage.removeItem("resumeData")
loadAdmin()
}


function clearLeetcode(){

localStorage.removeItem("leetcode")
loadAdmin()
}


/* ---------- LOAD PAGE ---------- */

window.onload=loadAdmin

function autoFillResume(){

document.getElementById("name").value="Lavender Sharma"
document.getElementById("email").value="lavender@gmail.com"
document.getElementById("phone").value="9876543210"
document.getElementById("address").value="Hyderabad, India"

document.getElementById("objective").value=
"Motivated Computer Science student aiming to build innovative software solutions."

document.getElementById("school10").value="ABC High School"
document.getElementById("year10").value="2020"
document.getElementById("marks10").value="95%"

document.getElementById("school12").value="XYZ Junior College"
document.getElementById("year12").value="2022"
document.getElementById("marks12").value="92%"

document.getElementById("college").value="Engineering College"
document.getElementById("degree").value="B.Tech CSE"
document.getElementById("yearGrad").value="2026"

document.getElementById("skills").value=
"Java, Python, HTML, CSS, JavaScript, SQL"

document.getElementById("projects").value=
"Portfolio Website, Chat Application, Weather App"

document.getElementById("certs").value=
"Python Certification, Web Development Bootcamp"

document.getElementById("exp").value=
"Intern at Tech Company - Worked on web applications"

document.getElementById("refs").value=
"Available upon request"

}

function autoFillPortfolio(){

document.getElementById("name").value="Lavender Sharma"
document.getElementById("email").value="lavender@gmail.com"
document.getElementById("phone").value="9876543210"
document.getElementById("location").value="Hyderabad"

document.getElementById("summary").value=
"A passionate developer focused on building impactful software projects."

document.getElementById("skills").value=
"Java, Python, Web Development, SQL"

document.getElementById("college").value="Engineering College"
document.getElementById("degree").value="B.Tech CSE"
document.getElementById("year").value="2026"

document.getElementById("project1").value="Portfolio Website"
document.getElementById("desc1").value="Personal portfolio showcasing projects"

document.getElementById("project2").value="AI Chat Assistant"
document.getElementById("desc2").value="ChatGPT-like AI chatbot using API"

document.getElementById("certs").value="Python, Web Development"

document.getElementById("experience").value=
"Intern at startup working on frontend"

document.getElementById("hackathons").value=
"Participated in GenAI Hackathon"

document.getElementById("achievements").value=
"Top 10 in coding competition"

document.getElementById("github").value="github.com/lavender"
document.getElementById("linkedin").value="linkedin.com/in/lavender"

}
function send() {
    let input = document.getElementById("msg");
    let message = input.value.trim();

    if (message === "") return;

    displayMessage(message, "user");
    input.value = "";

    let reply = getBotReply(message);
    setTimeout(() => {
        displayMessage(reply, "bot");
    }, 500);
}

function displayMessage(text, sender) {
    let chatbox = document.getElementById("chatbox");

    let msgDiv = document.createElement("div");
    msgDiv.className = sender;

    msgDiv.innerText = text;
    chatbox.appendChild(msgDiv);

    chatbox.scrollTop = chatbox.scrollHeight;
}

function handleEnter(event) {
    if (event.key === "Enter") {
        send();
    }
}
function getBotReply(message) {
    message = message.toLowerCase();

    const data = [
        {
            keywords: ["project", "projects", "idea", "build"],
            replies: [
                "You can build: Portfolio Website, Chat App, Blog Platform, or Resume Builder.",
                "Try projects like To-Do App, Weather App, or Mini E-commerce site.",
                "Good portfolio projects: AI chatbot, dashboard, or student management system."
            ]
        },
        {
            keywords: ["skills", "learn", "technology"],
            replies: [
                "Focus on HTML, CSS, JavaScript, GitHub, and DSA.",
                "Learn React after mastering JavaScript.",
                "Practice coding daily and build projects alongside."
            ]
        },
        {
            keywords: ["resume", "cv"],
            replies: [
                "Your resume should include: Skills, Projects, Education, Achievements.",
                "Keep your resume simple, 1 page, and ATS-friendly.",
                "Highlight your best 2–3 projects clearly."
            ]
        },
        {
            keywords: ["portfolio"],
            replies: [
                "A good portfolio has: About Me, Projects, Skills, Resume, Contact.",
                "Make your portfolio responsive and visually clean.",
                "Add GitHub and LinkedIn links."
            ]
        },
        {
            keywords: ["github"],
            replies: [
                "Upload all your projects to GitHub.",
                "Write proper README files for each project.",
                "Keep your GitHub active with regular commits."
            ]
        },
        {
            keywords: ["internship"],
            replies: [
                "Start applying after building 2–3 projects.",
                "Use LinkedIn, Internshala, and company websites.",
                "Prepare basic DSA and aptitude."
            ]
        },
        {
            keywords: ["placement", "job"],
            replies: [
                "Practice DSA, Aptitude, and build strong projects.",
                "Prepare HR questions and communication skills.",
                "Focus on problem-solving and consistency."
            ]
        },
        {
            keywords: ["first year", "beginner"],
            replies: [
                "Start with C programming and basic DSA.",
                "Build small projects like calculator or quiz app.",
                "Focus on fundamentals and consistency."
            ]
        }
    ];

    // 🔍 Matching logic
    for (let item of data) {
        for (let word of item.keywords) {
            if (message.includes(word)) {
                return randomReply(item.replies);
            }
        }
    }

    // 🧠 Smart fallback
    if (message.includes("how")) {
        return "Try breaking your goal into steps. I can guide you if you ask about projects, skills, or resume.";
    }

    if (message.includes("what")) {
        return "Can you be more specific? I can help with portfolio, coding, projects, or career guidance.";
    }

    // 🤖 Default response
    return "I'm your portfolio assistant 🤖. Ask me about projects, skills, resume, internships, or placements!";
}

// 🎲 Random reply generator
function randomReply(replies) {
    return replies[Math.floor(Math.random() * replies.length)];
}
function newchat() {
    let chatbox = document.getElementById("chatbox");

    // Clear chat messages
    chatbox.innerHTML = "";

    // Optional: Add welcome message
    displayMessage("Hi 👋 I'm your Portfolio Assistant. Ask me anything!", "bot");
}window.onload = function() {
    newchat();
};
