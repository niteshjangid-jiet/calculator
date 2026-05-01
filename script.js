const questions = [
    { q: "What is the chemical symbol for Gold?", a: "Au", options: ["Ag", "Au", "Gd", "Fe"] },
    { q: "Which planet is known as the Red Planet?", a: "Mars", options: ["Venus", "Mars", "Jupiter", "Saturn"] },
    { q: "What is the hardest natural substance on Earth?", a: "Diamond", options: ["Gold", "Iron", "Diamond", "Quartz"] },
    { q: "What gas do plants absorb from the atmosphere?", a: "Carbon Dioxide", options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon Dioxide"] },
    { q: "How many bones are in the adult human body?", a: "206", options: ["186", "206", "216", "226"] },
    { q: "What is the power house of the cell?", a: "Mitochondria", options: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"] },
    { q: "What is the boiling point of water at sea level?", a: "100°C", options: ["90°C", "100°C", "110°C", "120°C"] },
    { q: "Which element has the atomic number 1?", a: "Hydrogen", options: ["Helium", "Hydrogen", "Lithium", "Oxygen"] },
    { q: "What is the speed of light approx?", a: "300,000 km/s", options: ["150,000 km/s", "300,000 km/s", "1,000,000 km/s", "500,000 km/s"] },
    { q: "Who developed the theory of relativity?", a: "Albert Einstein", options: ["Isaac Newton", "Nikola Tesla", "Albert Einstein", "Marie Curie"] }
];

let currentIdx = 0;
let score = 0;
let userName = "";

const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

document.getElementById('start-btn').addEventListener('click', () => {
    userName = document.getElementById('username').value || "Guest";
    welcomeScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    document.getElementById('player-name').innerText = userName;
    loadQuestion();
});

function loadQuestion() {
    const q = questions[currentIdx];
    document.getElementById('question-text').innerText = q.q;
    document.getElementById('progress').style.width = `${(currentIdx / questions.length) * 100}%`;
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt, btn);
        container.appendChild(btn);
    });
    document.getElementById('next-btn').classList.add('hidden');
    document.getElementById('feedback').innerText = "";
}

function checkAnswer(choice, btn) {
    const correct = questions[currentIdx].a;
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);

    if (choice === correct) {
        btn.classList.add('correct');
        score++;
        document.getElementById('score-tracking').innerText = `Score: ${score}`;
    } else {
        btn.classList.add('wrong');
        allBtns.forEach(b => { if(b.innerText === correct) b.classList.add('correct'); });
    }
    document.getElementById('next-btn').classList.remove('hidden');
}

document.getElementById('next-btn').onclick = () => {
    currentIdx++;
    if (currentIdx < questions.length) loadQuestion();
    else showResults();
};

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    const percent = (score / questions.length) * 100;
    let grade = percent >= 80 ? "A" : percent >= 60 ? "B" : "C";
    document.getElementById('final-stats').innerHTML = `
        <h3>Great job, ${userName}!</h3>
        <p>Your Score: ${score} / ${questions.length}</p>
        <p>Percentage: ${percent}%</p>
        <p>Grade: ${grade}</p>
    `;
}

document.getElementById('restart-btn').onclick = () => location.reload();