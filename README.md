<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Science Quiz Master</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div id="welcome-screen" class="card">
            <h1>Science Quiz Master</h1>
            <p>Test your knowledge! Please enter your name to begin.</p>
            <input type="text" id="username" placeholder="Enter your name...">
            <button id="start-btn">Start Quiz</button>
        </div>

        <div id="quiz-screen" class="card hidden">
            <div class="quiz-header">
                <span id="player-name"></span>
                <span id="score-tracking">Score: 0</span>
            </div>
            <div class="progress-bar"><div id="progress"></div></div>
            <h2 id="question-text">Question Placeholder</h2>
            <div id="options-container" class="options-grid"></div>
            <div id="feedback" class="feedback"></div>
            <button id="next-btn" class="hidden">Next Question</button>
        </div>

        <div id="result-screen" class="card hidden">
            <h2>Quiz Results</h2>
            <div id="final-stats"></div>
            <button id="restart-btn">Restart Quiz</button>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
