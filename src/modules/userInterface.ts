import Question from './question';
import QuestionManager from "./question";
import ScoreManager from "./scores";

export default class UIManager{
    questionManager;
    scoreManager;
    currentQuestionIndex: number = 0;

    constructor(
        questionManager: QuestionManager,
        scoreManager: ScoreManager
    ){
        this.questionManager = questionManager;
        this.scoreManager = scoreManager;
    }

    startGame(){
        this.currentQuestionIndex = 0;
        this.renderStartButton();
    }

    renderStartButton(){
        const startButton = document.createElement('button');
        startButton.innerText ="start the Quiz";
        startButton.classList.add('button');
        const renderDiv = document.getElementById("rendering-area");
        if(renderDiv)
            renderDiv.appendChild(startButton);
        startButton.addEventListener('click', () => {
            this.renderQuestion();
        })
    }

    clearRenderDiv(){
        const renderDiv = document.getElementById("rendering-area");
        if(renderDiv)
            renderDiv.innerHTML = "";
    }

    renderQuestion(){
        this.clearRenderDiv();
        const renderDiv = document.getElementById("rendering-area");
        const currentQuestion: Question = this.questionManager.questions[this.currentQuestionIndex];

        const questionNameDiv: HTMLElement = document.createElement('div');
        questionNameDiv.innerHTML = currentQuestion.question + "(" +currentQuestion.difficulty + ")";
        
        if(renderDiv){
            renderDiv.append(questionNameDiv);
        }

        for(let i = 0;i<4;i++){
            const optionsButton = document.createElement('button');
            optionsButton.innerText = currentQuestion.options[i];
            optionsButton.id = "button"+i;
            optionsButton.classList.add('button-row');
            optionsButton.addEventListener('click', () => {
                this.selectButton(i);
            })
            if(renderDiv){
                renderDiv.append(optionsButton);
            }
        }

        
    }

    appendToRenderingArea(item: HTMLElement) {
        const renderDiv = document.getElementById("rendering-area");
        
        if(renderDiv) {
            renderDiv.appendChild(item);
        }
    }

    addPlayAgainButton() {
        const playAgain = document.createElement('button');
        playAgain.innerHTML = "Play again without saving";
        playAgain.classList.add('button');

        this.appendToRenderingArea(playAgain);
        playAgain.addEventListener('click', () => {
            this.clearRenderDiv();
            this.startGame();
        })
    }

    selectButton(selectedIndex: number){
        const currentQuestion: Question = this.questionManager.questions[this.currentQuestionIndex];

        const correctIndex: number = currentQuestion.correctAnswer;
        const questionDifficulty: string = currentQuestion.difficulty;
        if(selectedIndex == correctIndex){
            this.scoreManager.incrementScore(questionDifficulty);
            console.log("correctly selected");
        }
        this.currentQuestionIndex++;
        if(this.currentQuestionIndex == 5){
            const saveScoreToLeaderboard = document.createElement('button');
            saveScoreToLeaderboard.innerHTML = "Save Score to Leaderboard";
            saveScoreToLeaderboard.classList.add('button');

            this.appendToRenderingArea(saveScoreToLeaderboard);

            this.addPlayAgainButton();

            saveScoreToLeaderboard.addEventListener('click', () => {
                this.clearRenderDiv();
                this.createUsernameField();
            })
            return;
        }
        this.renderQuestion();
        
    }

    renderLeaderBoard(){
        this.clearRenderDiv();
        const renderDiv = document.getElementById("rendering-area");
        const leaderBoardData = this.scoreManager.getLeaderBoard();
        const leaderBoard = document.createElement('div');
        
        if(renderDiv) {
            renderDiv.classList.add('score-table');
            const sorted = [...leaderBoardData].sort((a, b) => b.userScore - a.userScore);

            renderDiv.innerHTML = `
                <table>
                    <thead>
                        <tr><th>User</th><th>Score</th></tr>
                    </thead>
                    <tbody>
                        ${sorted.map(entry => `
                            <tr>
                                <td>${entry.userName}</td>
                                <td>${entry.userScore}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
        }
    }

    createUsernameField() {
        this.clearRenderDiv();
        const renderDiv = document.getElementById("rendering-area");
        const nameInput = document.createElement('input');
        const submitBtn = document.createElement('button');

        nameInput.id = "username-input";

        submitBtn.innerHTML = "Submit Username";
        submitBtn.id = "submit-score";
        submitBtn.classList.add('submit-score');

        if(renderDiv) {
            renderDiv.appendChild(nameInput);
            renderDiv.appendChild(submitBtn);
        }

        submitBtn.addEventListener('click', () => {
            const username = nameInput.value.trim();
            if(username != "") {
                this.scoreManager.saveScore(username);
                this.renderLeaderBoard();

                this.addPlayAgainButton();

                nameInput.value = "";
                this.scoreManager.score = 0;
            }
            else {
                alert("Please enter Username");
            }
        })
    }

}