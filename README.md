
# 🛡️ Password Strength Analyzer

A beginner-friendly cybersecurity project built using HTML, CSS, and JavaScript to analyze password strength and provide security recommendations.

## 📌 Project Overview

The Password Strength Analyzer evaluates passwords using multiple security checks, including password length, character diversity, common password detection, repeated characters, and sequential patterns.

It provides a visual dashboard with colour-coded strength levels, a security score, and recommendations to help users understand password security.

## ✨ Features

- Password strength analysis
- Weak, Medium, Strong, and Very Strong classifications
- Uppercase and lowercase detection
- Number and special character detection
- Common password detection
- Repeated character detection
- Sequential pattern detection
- Security score and percentage
- Password requirements checklist
- Security feedback and recommendations
- Show/Hide password functionality
- Character counter
- Clear and reset functionality
- Responsive dark-themed interface
- Browser-side password analysis

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Password analysis and functionality |

## 📂 Project Structure

Password-Strength-Analyzer/
│
├── index.html
├── style.css
├── script.js
└── README.md

## 🚀 How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open index.html in your browser.
4. Enter a sample password.
5. Click Analyze Password.
6. View the results and recommendations.

## 🔍 Password Analysis Logic

The analyzer checks:

1. Minimum password length.
2. Uppercase letters.
3. Lowercase letters.
4. Numbers.
5. Special characters.
6. Common password patterns.
7. Repeated characters.
8. Sequential patterns.

The project uses a simple educational scoring model with a maximum score of 9.

## 📊 Strength Classification

| Score | Classification |
|---|---|
| 0–3 | Weak |
| 4–5 | Medium |
| 6–7 | Strong |
| 8–9 | Very Strong |


## 🔐 Security and Privacy

- Password analysis runs locally in the browser.
- The application does not intentionally transmit or store entered passwords.
- No backend or database is required.

## ⚠️ Limitations

- Uses a small common-password list.
- Checks only selected sequential patterns.
- Does not check passwords against real breached-password databases.
- The scoring system is educational and does not calculate actual password entropy.
- It is not intended for production authentication systems.

## 📚 Learning Outcomes

Through this project, I practised:

- HTML page structure
- CSS layouts and responsive design
- JavaScript functions and event listeners
- Regular expressions
- Conditional statements
- Password validation logic
- DOM manipulation
- Basic cybersecurity concepts
- GitHub repository management

## 👨‍💻 Author

**Uday Kumar Pasam**

Cybersecurity Student | Aspiring SOC Analyst

## 📄 Disclaimer

This project is developed for educational and learning purposes. Do not use it as a replacement for professional password security auditing tools.
