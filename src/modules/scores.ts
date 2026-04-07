import Question from "./question";

export interface UserScore {
    userName: string;
    userScore: number;
}

export default class ScoreManager{
    score: number = 0;
    correctAnswers: number = 0;
    private leaderBoard: UserScore[] = [];

    incrementScore(difficulty: string) {
        switch(difficulty) {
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

    saveScore(username: string) {
        const data = { userName: username, userScore: this.score };
        this.leaderBoard.push(data);
    }

    getLeaderBoard() {
        return this.leaderBoard;
    }
}