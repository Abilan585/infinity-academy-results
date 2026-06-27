const studentsDatabase = {
    "INF6351": { name: "U. Abishek", math: 35, mGrade: "S", sci: 46, sGrade: "S", eng: 30, eGrade: "W", hist: 54, hGrade: "C", tam: 46, tGrade: "S", total: 211, avg: "42.20", rank: "6 / 9", pass: true },
    "INF6352": { name: "K. Nilukka", math: 52, mGrade: "C", sci: 62, sGrade: "C", eng: 14, eGrade: "W", hist: 46, hGrade: "S", tam: 57, tGrade: "C", total: 231, avg: "46.20", rank: "4 / 9", pass: true },
    "INF6353": { name: "J. Nithiyakumar", math: 32, mGrade: "W", sci: 38, sGrade: "S", eng: 19, eGrade: "W", hist: 0,  hGrade: "W", tam: 50, tGrade: "C", total: 139, avg: "27.80", rank: "9 / 9", pass: false },
    "INF6354": { name: "V. Ragul", math: 50, mGrade: "C", sci: 55, sGrade: "C", eng: 0,  eGrade: "W", hist: 51, hGrade: "C", tam: 65, tGrade: "B", total: 221, avg: "44.20", rank: "5 / 9", pass: true },
    "INF6355": { name: "S. Rukshanthini", math: 75, mGrade: "A", sci: 74, sGrade: "B", eng: 24, eGrade: "W", hist: 76, hGrade: "A", tam: 72, tGrade: "B", total: 321, avg: "64.20", rank: "2 / 9", pass: true },
    "INF6356": { name: "M. Sathithya", math: 65, mGrade: "B", sci: 71, sGrade: "B", eng: 37, eGrade: "S", hist: 77, hGrade: "A", tam: 75, tGrade: "A", total: 325, avg: "65.00", rank: "1 / 9", pass: true },
    "INF6357": { name: "L. Sageerthana", math: 52, mGrade: "C", sci: 63, sGrade: "C", eng: 45, eGrade: "S", hist: 79, hGrade: "A", tam: 75, tGrade: "A", total: 314, avg: "62.80", rank: "3 / 9", pass: true },
    "INF6358": { name: "S. Lakshan", math: 20, mGrade: "W", sci: 43, sGrade: "S", eng: 18, eGrade: "W", hist: 36, hGrade: "S", tam: 45, tGrade: "S", total: 162, avg: "32.40", rank: "8 / 9", pass: false },
    "INF6359": { name: "S. Ladhurshan", math: 30, mGrade: "W", sci: 45, sGrade: "S", eng: 30, eGrade: "W", hist: 55, hGrade: "C", tam: 48, tGrade: "S", total: 208, avg: "41.60", rank: "7 / 9", pass: true }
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
        
        // Populate text details
        document.getElementById("resName").textContent = student.name;
        document.getElementById("resIndex").textContent = indexNum;
        
        // Marks Column
        document.getElementById("mMath").textContent = student.math;
        document.getElementById("mSci").textContent = student.sci;
        document.getElementById("mEng").textContent = student.eng;
        document.getElementById("mHist").textContent = student.hist;
        document.getElementById("mTam").textContent = student.tam;
        
        // Grades Column
        document.getElementById("gMath").textContent = student.mGrade;
        document.getElementById("gSci").textContent = student.sGrade;
        document.getElementById("gEng").textContent = student.eGrade;
        document.getElementById("gHist").textContent = student.hGrade;
        document.getElementById("gTam").textContent = student.tGrade;
        
        // Summary
        document.getElementById("resTotal").textContent = student.total;
        document.getElementById("resAvg").textContent = student.avg + "%";
        document.getElementById("resRank").textContent = student.rank;
        
        // Set up Pass/Fail Colored Boxes
        const statusBox = document.getElementById("resStatus");
        if (student.pass) {
            statusBox.textContent = "PASSED";
            statusBox.className = "pass-box";
            document.getElementById("congratsSection").style.display = "block";
        } else {
            statusBox.textContent = "FAILED";
            statusBox.className = "fail-box";
            document.getElementById("congratsSection").style.display = "none";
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