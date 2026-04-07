export default class ScoreManager {
    constructor() {
        this.score = 0;
        this.correctAnswers = 0;
        this.leaderBoard = [];
    }
    incrementScore(difficulty) {
        switch (difficulty) {
            case "Easy":
                this.score += 1;
                break;
            case "Medium":
                this.score += 2;
                break;
            case "Hard":
                this.score += 3;
                break;
            default:
                this.score += 10;
        }
        this.correctAnswers++;
    }
    getScore() {
        console.log("Correct Answer: " + this.correctAnswers);
        return this.score;
    }
    saveScore(username) {
        const data = { userName: username, userScore: this.score };
        this.leaderBoard.push(data);
    }
    getLeaderBoard() {
        return this.leaderBoard;
    }
}
//# sourceMappingURL=scores.js.map