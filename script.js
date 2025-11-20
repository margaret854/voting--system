// Voice Function
function speak(text){
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    msg.lang = "en-US";
    msg.rate = 1;
    speechSynthesis.speak(msg);
}

// Theme Toggle
document.getElementById("switchTheme").onclick = () => {
    document.body.classList.toggle("light");
};

// Welcome → Voting
document.getElementById("startVoting").onclick = () => {
    document.getElementById("welcomeScreen").classList.add("hidden");
    document.getElementById("votingSection").classList.remove("hidden");
    speak("Welcome to the community voting system");
};

// Load stored votes
let votes = {
    "Candidate A": parseInt(localStorage.getItem("A")) || 0,
    "Candidate B": parseInt(localStorage.getItem("B")) || 0,
    "Candidate C": parseInt(localStorage.getItem("C")) || 0
};

function saveVotes(){
    localStorage.setItem("A", votes["Candidate A"]);
    localStorage.setItem("B", votes["Candidate B"]);
    localStorage.setItem("C", votes["Candidate C"]);
}

// Voting
document.querySelectorAll(".voteBtn").forEach(btn=>{
    btn.onclick = () => {
        let candidate = btn.parentElement.dataset.candidate;

        votes[candidate]++;
        saveVotes();

        let msg = document.getElementById("message");
        msg.innerText = `✔ Vote recorded for ${candidate}!`;
        msg.style.color = "#00ffea";
        speak(`Vote recorded for ${candidate}`);

        setTimeout(()=>msg.innerText="",3000);
    };
});

// Admin Login
document.getElementById("adminLogin").onclick = () => {
    document.getElementById("pinPopup").classList.remove("hidden");
};

document.getElementById("closePin").onclick = () => {
    document.getElementById("pinPopup").classList.add("hidden");
};

document.getElementById("submitPin").onclick = () => {
    let pin = document.getElementById("adminPin").value;

    if(pin === "1234"){
        document.getElementById("pinPopup").classList.add("hidden");
        showResults();
        speak("Admin access granted");
    } else {
        alert("Incorrect PIN!");
        speak("Incorrect pin");
    }
};

// Show Results
function showResults(){
    document.getElementById("resultsBox").classList.remove("hidden");
    document.getElementById("resA").innerText = votes["Candidate A"];
    document.getElementById("resB").innerText = votes["Candidate B"];
    document.getElementById("resC").innerText = votes["Candidate C"];

    generateChart();
    speak("Here are the voting results");
}

// Close Results
document.getElementById("closeResults").onclick = () => {
    document.getElementById("resultsBox").classList.add("hidden");
};

// Reset Votes
document.getElementById("resetVotes").onclick = () => {
    if(confirm("Reset all votes?")){
        votes = {"Candidate A":0,"Candidate B":0,"Candidate C":0};
        saveVotes();
        speak("Votes have been reset");
        alert("Votes reset.");
    }
};

// Print
document.getElementById("printResults").onclick = () => {
    window.print();
};

// Chart Animation
function generateChart(){
    const canvas = document.getElementById("chartCanvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0,0,400,250);

    let bars = [
        {label:"A", value:votes["Candidate A"], color:"#ffd700"},
        {label:"B", value:votes["Candidate B"], color:"#1bc9c9"},
        {label:"C", value:votes["Candidate C"], color:"#ff52a8"},
    ];

    let x = 50;

    bars.forEach(bar => {
        let height = bar.value * 5;
        let y = 230 - height;

        ctx.fillStyle = bar.color;
        ctx.fillRect(x, y, 80, height);

        ctx.fillStyle = "white";
        ctx.fillText(bar.label, x+30, 245);

        x += 120;
    });
}

