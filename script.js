// 20 IT MCQs
let questions = [
    { q: "Hva står CPU for?", options: ["Central Processing Unit","Computer Personal Unit","Central Program Unit","Control Processing Unit"], a: "Central Processing Unit" },
    { q: "Hva er RAM?", options: ["Random Access Memory","Read Access Memory","Rapid Action Memory","Remote Access Memory"], a: "Random Access Memory" },
    { q: "Hva brukes HTML til?", options: ["Lage nettsider","Programmere spill","Lage databaser","Redigere bilder"], a: "Lage nettsider" },
    { q: "Hva står URL for?", options: ["Uniform Resource Locator","Universal Resource Link","Unified Resource Locator","Unique Resource Link"], a: "Uniform Resource Locator" },
    { q: "Hva er et operativsystem?", options: ["Software som styrer maskinen","En type prosessor","En nettside","Et programmeringsspråk"], a: "Software som styrer maskinen" },
    { q: "Hva gjør en firewall?", options: ["Beskytter mot nettangrep","Øker RAM","Lager backup","Overvåker CPU"], a: "Beskytter mot nettangrep" },
    { q: "Hva står GPU for?", options: ["Graphics Processing Unit","General Processing Unit","Graphical Program Unit","Global Processing Unit"], a: "Graphics Processing Unit" },
    { q: "Hva brukes Python til?", options: ["Programmering","Bygge hus","Tegning","Matematikk"], a: "Programmering" },
    { q: "Hva er en IP-adresse?", options: ["Identifikasjon på nettverk","Et passord","Et programmeringsspråk","Et virus"], a: "Identifikasjon på nettverk" },
    { q: "Hva er en datamaskinvirus?", options: ["Skadelig programvare","Et spill","En nettside","Et filformat"], a: "Skadelig programvare" },
    { q: "Hva står SSD for?", options: ["Solid State Drive","Software Storage Device","System Storage Disk","Secure Storage Drive"], a: "Solid State Drive" },
    { q: "Hva brukes CSS til?", options: ["Styling nettsider","Programmering","Databasespørsmål","Nettverksoppsett"], a: "Styling nettsider" },
    { q: "Hva betyr HTTP?", options: ["HyperText Transfer Protocol","Hyperlink Text Transfer Program","Hyper Transfer Text Protocol","Home Transfer Text Program"], a: "HyperText Transfer Protocol" },
    { q: "Hva er cloud computing?", options: ["Bruk av internettbaserte ressurser","Lagring på harddisk","Programmering på PC","Virusbeskyttelse"], a: "Bruk av internettbaserte ressurser" },
    { q: "Hva er open source software?", options: ["Programvare med åpen kildekode","Kommersiell software","Et spill","En nettside"], a: "Programvare med åpen kildekode" },
    { q: "Hva er HTML elementer?", options: ["Byggesteiner på en nettside","En type RAM","En type CPU","En database"], a: "Byggesteiner på en nettside" },
    { q: "Hva er JavaScript?", options: ["Programmeringsspråk","Datavirus","En nettside","Et hardware-element"], a: "Programmeringsspråk" },
    { q: "Hva gjør en router?", options: ["Sender data mellom nettverk","Øker RAM","Beskytter mot virus","Lager nettsider"], a: "Sender data mellom nettverk" },
    { q: "Hva er en database?", options: ["Organisert lagring av data","En nettside","Et operativsystem","Et programmeringsspråk"], a: "Organisert lagring av data" },
    { q: "Hva er AI?", options: ["Artificial Intelligence","Automatic Internet","Advanced Information","Artificial Internet"], a: "Artificial Intelligence" }
];

let index=0, score=0, username="";
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")||"[]");

function startQuiz(){
    let nameInput=document.getElementById("username").value;
    if(!nameInput){ alert("Skriv navnet ditt!"); return; }
    username=nameInput;
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");
    showQuestion();
}

function showQuestion(){
    let q=questions[index];
    document.getElementById("question").textContent=q.q;
    let optionsHtml="";
    q.options.forEach(opt=>{
        optionsHtml+=`<button class="optionBtn" onclick="checkAnswer('${opt}')">${opt}</button>`;
    });
    document.getElementById("options").innerHTML=optionsHtml;
    document.getElementById("score").textContent="Poeng: "+score;
    let feedback=document.getElementById("feedback");
    feedback.textContent="";
    feedback.style.opacity=0;
}

function checkAnswer(selected){
    let feedback=document.getElementById("feedback");
    feedback.style.opacity=1;
    if(selected===questions[index].a){ score++; feedback.textContent="Riktig! 💜"; feedback.style.color="lightgreen"; }
    else{ feedback.textContent="Feil 😢 Riktig: "+questions[index].a; feedback.style.color="pink"; }
    index++;
    if(index<questions.length){ setTimeout(()=>{ feedback.style.opacity=0; showQuestion(); },1200); }
    else{ setTimeout(endQuiz,1200); }
}

function endQuiz(){
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");
    leaderboard.push({name:username,score:score});
    leaderboard.sort((a,b)=>b.score-a.score);
    localStorage.setItem("leaderboard",JSON.stringify(leaderboard));
    document.getElementById("finalText").textContent=`${username}, du fikk ${score} poeng!`;
    let lbHTML="";
    leaderboard.forEach(item=>{ lbHTML+=`<li>${item.name} - ${item.score}</li>`; });
    document.getElementById("leaderboard").innerHTML=lbHTML;
}

function restart(){
    index=0; score=0;
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.remove("hidden");
}

function goBack(){
    if(index>0) index--;
    score=Math.max(score-1,0);
    showQuestion();
}

// PARTICLE ANIMATION
const canvas=document.getElementById("particleCanvas");
const ctx=canvas.getContext("2d");
let particles=[];
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

function random(min,max){ return Math.random()*(max-min)+min; }

function createParticles(){
    particles=[];
    for(let i=0;i<100;i++){
        particles.push({
            x: random(0,canvas.width),
            y: random(0,canvas.height),
            r: random(2,5),
            d: random(1,4)
        });
    }
}
createParticles();

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="rgba(255,255,255,0.7)";
    particles.forEach(p=>{
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
        p.y+=p.d;
        if(p.y>canvas.height){ p.y=0; p.x=random(0,canvas.width); }
    });
    requestAnimationFrame(draw);
}
draw();

window.addEventListener('resize',()=>{
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
    createParticles();
});
