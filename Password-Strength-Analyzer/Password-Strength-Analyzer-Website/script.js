
/* ===================================
   PASSWORD SECURITY ANALYZER
=================================== */


// PART 1: GET HTML ELEMENTS

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const analyzeBtn = document.getElementById("analyzeBtn");

const clearBtn = document.getElementById("clearBtn");

const lengthCount = document.getElementById("lengthCount");


// PART 2: UPDATE REQUIREMENT STATUS

function updateStatus(id, passed) {

    const element = document.getElementById(id);

    if (passed) {
        element.textContent = "PASS";
        element.className = "status pass";
    } else {
        element.textContent = "FAIL";
        element.className = "status fail";
    }

}


// PART 3: PASSWORD ANALYSIS

function analyzePassword() {

    const password = passwordInput.value;

    const length = password.length;

    if (password === "") {
        alert("Please enter a password first!");
        return;
    }


    // PART 4: CHECK REQUIREMENTS

    const hasUppercase = /[A-Z]/.test(password);

    const hasLowercase = /[a-z]/.test(password);

    const hasNumber = /[0-9]/.test(password);

    const hasSpecial = /[^A-Za-z0-9]/.test(password);


    // Common passwords

    const commonPasswords = [
        "password123",
        "admin123",
        "qwerty123",
        "welcome123",
        "abc12345"
    ];

    const isCommon = commonPasswords.includes(
        password.toLowerCase()
    );


    // Repeated characters

    const hasRepeated = /(.)\1/.test(password);


    // Sequential patterns

    const sequentialPatterns = [
        "1234",
        "abcd",
        "qwerty"
    ];

    const hasSequential = sequentialPatterns.some(
        pattern => password.toLowerCase().includes(pattern)
    );


    // PART 5: CALCULATE SCORE

    let score = 0;

    if (length >= 8) score++;

    if (length >= 12) score++;

    if (hasUppercase) score++;

    if (hasLowercase) score++;

    if (hasNumber) score++;

    if (hasSpecial) score++;

    if (!isCommon) score++;

    if (!hasSequential) score++;

    if (!hasRepeated) score++;


    // PART 6: DETERMINE STRENGTH

    let strength = "";

    let strengthColor = "";

    if (score <= 3) {

        strength = "WEAK";
        strengthColor = "#ef4444";

    } else if (score <= 5) {

        strength = "MEDIUM";
        strengthColor = "#facc15";

    } else if (score <= 7) {

        strength = "STRONG";
        strengthColor = "#f97316";

    } else {

        strength = "VERY STRONG";
        strengthColor = "#22c55e";

    }


    // PART 7: DISPLAY STRENGTH

    const strengthElement = document.getElementById("strength");

    strengthElement.textContent = strength;

    strengthElement.style.color = strengthColor;

    document.getElementById("score").textContent = score + "/9";


    // Progress bar

    const progress = (score / 9) * 100;

    const progressBar = document.getElementById("strengthProgress");

    progressBar.style.width = progress + "%";

    progressBar.style.backgroundColor = strengthColor;


    // PART 8: REQUIREMENT RESULTS

    updateStatus("length", length >= 8);

    updateStatus("uppercase", hasUppercase);

    updateStatus("lowercase", hasLowercase);

    updateStatus("numbers", hasNumber);

    updateStatus("special", hasSpecial);


    // Common password status

    const commonElement = document.getElementById("common");

    if (isCommon) {

        commonElement.textContent = "DETECTED";

        commonElement.className = "status fail";

    } else {

        commonElement.textContent = "NOT FOUND";

        commonElement.className = "status pass";

    }


    updateStatus("repeated", !hasRepeated);

    updateStatus("sequential", !hasSequential);


    // PART 9: SECURITY DASHBOARD

    const percentage = Math.round((score / 9) * 100);

    document.getElementById("securityPercentage").textContent =
        percentage + "%";


    const passedCount = [

        length >= 8,

        hasUppercase,

        hasLowercase,

        hasNumber,

        hasSpecial,

        !isCommon,

        !hasRepeated,

        !hasSequential

    ].filter(Boolean).length;


    document.getElementById("passedCount").textContent =
        passedCount + "/8";


    // PART 10: SECURITY FEEDBACK

    const feedback = document.getElementById("securityFeedback");

    if (score <= 3) {

        feedback.textContent =
            "Critical: This password is weak. Increase its length and add different character types.";

    } else if (score <= 5) {

        feedback.textContent =
            "Warning: This password needs improvement. Avoid common patterns and use more characters.";

    } else if (score <= 7) {

        feedback.textContent =
            "Good: Your password has several strong characteristics. Consider making it longer.";

    } else {

        feedback.textContent =
            "Excellent: This password passes all checks in this educational analyzer.";

    }


    // PART 11: RECOMMENDATIONS

    const recommendations = [];

    if (length < 8) {
        recommendations.push("Use at least 8 characters.");
    }

    if (length < 12) {
        recommendations.push("Consider using 12 or more characters.");
    }

    if (!hasUppercase) {
        recommendations.push("Add uppercase letters (A-Z).");
    }

    if (!hasLowercase) {
        recommendations.push("Add lowercase letters (a-z).");
    }

    if (!hasNumber) {
        recommendations.push("Add numbers (0-9).");
    }

    if (!hasSpecial) {
        recommendations.push("Add special characters (!, @, #, $).");
    }

    if (isCommon) {
        recommendations.push("Avoid common passwords.");
    }

    if (hasRepeated) {
        recommendations.push("Avoid repeated characters.");
    }

    if (hasSequential) {
        recommendations.push("Avoid sequential patterns.");
    }

    if (recommendations.length === 0) {
        recommendations.push("Great! All current checks passed.");
    }


    const recommendationList =
        document.getElementById("recommendations");

    recommendationList.innerHTML = "";

    recommendations.forEach(function (recommendation) {

        const li = document.createElement("li");

        li.textContent = recommendation;

        recommendationList.appendChild(li);

    });


    // PART 12: ANALYSIS STATUS

    document.getElementById("analysisStatus").textContent =
        "Analysis completed successfully";

    document.querySelector(".status-dot").style.backgroundColor =
        strengthColor;

}


// PART 13: SHOW / HIDE PASSWORD

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.textContent = "Hide";

    } else {

        passwordInput.type = "password";

        togglePassword.textContent = "Show";

    }

});


// PART 14: ANALYZE BUTTON

analyzeBtn.addEventListener("click", analyzePassword);


// PART 15: CHARACTER COUNTER

passwordInput.addEventListener("input", function () {

    lengthCount.textContent = passwordInput.value.length;

});


// PART 16: CLEAR BUTTON

clearBtn.addEventListener("click", function () {

    passwordInput.value = "";

    lengthCount.textContent = "0";


    // Reset strength

    const strengthElement = document.getElementById("strength");

    strengthElement.textContent = "Not Analyzed";

    strengthElement.style.color = "";


    // Reset score and progress

    document.getElementById("score").textContent = "0/9";

    const progressBar = document.getElementById("strengthProgress");

    progressBar.style.width = "0%";

    progressBar.style.backgroundColor = "";


    // Reset requirements

    const statusIds = [
        "length",
        "uppercase",
        "lowercase",
        "numbers",
        "special",
        "common",
        "repeated",
        "sequential"
    ];

    statusIds.forEach(function (id) {

        const element = document.getElementById(id);

        element.textContent = "-";

        element.className = "status";

    });


    // Reset dashboard

    document.getElementById("securityPercentage").textContent = "0%";

    document.getElementById("passedCount").textContent = "0/8";

    document.getElementById("securityFeedback").textContent =
        "Enter a password to begin analysis.";


    // Reset recommendations

    document.getElementById("recommendations").innerHTML = "";


    // Reset analysis status

    document.getElementById("analysisStatus").textContent =
        "Waiting for password analysis";

    document.querySelector(".status-dot").style.backgroundColor =
        "#facc15";


    // Reset password visibility

    passwordInput.type = "password";

    togglePassword.textContent = "Show";


    passwordInput.focus();

});


// PROJECT LOADED

console.log("Password Security Analyzer Loaded Successfully!");
