export default class UIManager {
    constructor(questionManager, scoreManager) {
        this.currentQuestionIndex = 0;
        this.questionManager = questionManager;
        this.scoreManager = scoreManager;
    }
    startGame() {
        this.renderStartButton();
    }
    renderStartButton() {
        const startButton = document.createElement('button');
        startButton.innerText = "start the Quiz";
        const renderDiv = document.getElementById("rendering-area");
        if (renderDiv)
            renderDiv.appendChild(startButton);
        startButton.addEventListener('click', () => {
            this.renderQuestion();
        });
    }
    clearRenderDiv() {
        const renderDiv = document.getElementById("rendering-area");
        if (renderDiv)
            renderDiv.innerHTML = "";
    }
    renderQuestion() {
        this.clearRenderDiv();
        const renderDiv = document.getElementById("rendering-area");
        const currentQuestion = this.questionManager.questions[this.currentQuestionIndex];
        const questionNameDiv = document.createElement('div');
        questionNameDiv.innerHTML = currentQuestion.question + "(" + currentQuestion.difficulty + ")";
        if (renderDiv) {
            renderDiv.append(questionNameDiv);
        }
        for (let i = 0; i < 4; i++) {
            const optionsButton = document.createElement('button');
            optionsButton.innerText = currentQuestion.options[i];
            optionsButton.addEventListener('click', () => {
                this.selectButton(i);
            });
            if (renderDiv) {
                renderDiv.append(optionsButton);
            }
        }
    }
    selectButton(selectedIndex) {
        const currentQuestion = this.questionManager.questions[this.currentQuestionIndex];
        const correctIndex = currentQuestion.correctAnswer;
        if (selectedIndex == correctIndex) {
            //score up
            console.log("correctly selected");
        }
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex == 5) {
            //create 2 buttons and chose to add a new player or show score board with current player list
            this.renderLeaderBoard();
            return;
            //--------------------------------------------------------------------------------------------/
        }
        this.renderQuestion();
    }
    renderLeaderBoard() {
        this.clearRenderDiv();
    }
}
//# sourceMappingURL=userInterface.js.map