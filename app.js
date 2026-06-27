const studentsDatabase = {
    "INF6351": { name: "U. Abishek", math: 35, sci: 46, eng: 30, hist: 54, tam: 46, ict: 50, total: 261, avg: "43.50", rank: "6 / 9", pass: true },
    "INF6352": { name: "K. Nilukka", math: 52, sci: 62, eng: 14, hist: 46, tam: 57, ict: 55, total: 286, avg: "47.67", rank: "4 / 9", pass: true },
    "INF6353": { name: "J. Nithiyakumar", math: 32, sci: 38, eng: 19, hist: 0, tam: 50, ict: 35, total: 174, avg: "29.00", rank: "9 / 9", pass: false },
    "INF6354": { name: "V. Ragul", math: 50, sci: 55, eng: 40, hist: 51, tam: 65, ict: 52, total: 313, avg: "52.17", rank: "5 / 9", pass: true },
    "INF6355": { name: "S. Rukshanthini", math: 75, sci: 74, eng: 64, hist: 76, tam: 72, ict: 80, total: 441, avg: "73.50", rank: "2 / 9", pass: true },
    "INF6356": { name: "M. Sathithya", math: 65, sci: 71, eng: 57, hist: 77, tam: 75, ict: 85, total: 430, avg: "71.67", rank: "1 / 9", pass: true },
    "INF6357": { name: "L. Sageerthana", math: 52, sci: 63, eng: 45, hist: 79, tam: 75, ict: 61, total: 375, avg: "62.50", rank: "3 / 9", pass: true },
    "INF6358": { name: "S. Lakshan", math: 20, sci: 43, eng: 18, hist: 36, tam: 45, ict: 30, total: 192, avg: "32.00", rank: "8 / 9", pass: false },
    "INF6359": { name: "S. Ladhurshan", math: 30, sci: 45, eng: 30, hist: 55, tam: 48, ict: 48, total: 256, avg: "42.67", rank: "7 / 9", pass: true }
};

function checkResults() {
    const inputField = document.getElementById("studentIndex");
    const errorMsg = document.getElementById("errorMsg");
    const inputCard = document.getElementById("inputCard");
    const resultCard = document.getElementById("resultCard");
    
    const indexNum = inputField.value.trim().toUpperCase();
    
    errorMsg.textContent = "";

    if (indexNum === "") {
        errorMsg.textContent = "Please enter an Index Number.";
        return;
    }

    if (studentsDatabase[indexNum]) {
        const student = studentsDatabase[indexNum];
        
        document.getElementById("resName").textContent = student.name;
        document.getElementById("resIndex").textContent = indexNum;
        document.getElementById("mMath").textContent = student.math;
        document.getElementById("mSci").textContent = student.sci;
        document.getElementById("mEng").textContent = student.eng;
        document.getElementById("mHist").textContent = student.hist;
        document.getElementById("mTam").textContent = student.tam;
        document.getElementById("mIct").textContent = student.ict;
        document.getElementById("resTotal").textContent = student.total;
        document.getElementById("resAvg").textContent = student.avg;
        document.getElementById("resRank").textContent = student.rank;
        
        const congrats = document.getElementById("congratsSection");
        if (student.pass) {
            congrats.style.display = "block";
        } else {
            congrats.style.display = "none";
        }

        inputCard.classList.add("hidden");
        resultCard.classList.remove("hidden");
    } else {
        errorMsg.textContent = "Invalid Index Number! Please try again.";
    }
}

function resetPortal() {
    document.getElementById("studentIndex").value = "";
    document.getElementById("errorMsg").textContent = "";
    document.getElementById("resultCard").classList.add("hidden");
    document.getElementById("inputCard").classList.remove("hidden");
}