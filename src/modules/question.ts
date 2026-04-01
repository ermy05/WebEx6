export default interface Question {
    id: number;
    category: string;
    difficulty: string;
    question: string;
    options: string[];
    correctAnswer: number;
}

export default class QuestionManager{
    questions: Question[] = [];
    private allQuestions: Question[] = [];  

    constructor(file: string){
        this.loadQuestions(file);
    }

    async loadQuestions(file: string): Promise<void> {
          
        try {
            const response = await fetch(file);
            const data = await response.json();
            this.allQuestions = data["questions"];
            this.distributeQuestions();
            console.log("questions are:");
            console.log(this.questions);
        } catch (error) {
            console.error("Error loading questions:", error);
        }
    }

    private distributeQuestions(): void {
        const easy = this.allQuestions.filter(Question => Question.difficulty === "Easy");
        const medium = this.allQuestions.filter(Question => Question.difficulty === "Medium");
        const hard = this.allQuestions.filter(Question => Question.difficulty === "Hard");

        this.questions[0] = easy[Math.floor(Math.random() * 10)];
        do{
            this.questions[1] = easy[Math.floor(Math.random() * 10)];
        }while(this.questions[1] == this.questions[0])

        this.questions[2] = medium[Math.floor(Math.random() * 10)];
        do{
            this.questions[3] = medium[Math.floor(Math.random() * 10)];
        }while(this.questions[3] == this.questions[2])

        this.questions[4] = hard[Math.floor(Math.random() * 10)];

        this.questions.sort(() => Math.random() - 0.5);
    }
}