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

    renderLeaderboard() {
        const renderDiv = document.getElementById("rendering-area");
        
        if(renderDiv) {
            renderDiv.classList.add('score-table');
            const sorted = [...this.leaderBoard].sort((a, b) => b.userScore - a.userScore);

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
}