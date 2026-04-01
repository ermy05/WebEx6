var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export default class QuestionManager {
    constructor(file) {
        this.questions = [];
        this.allQuestions = [];
        this.loadQuestions(file);
    }
    loadQuestions(file) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(file);
                const data = yield response.json();
                this.allQuestions = data["questions"];
                this.distributeQuestions();
                console.log("questions are:");
                console.log(this.questions);
            }
            catch (error) {
                console.error("Error loading questions:", error);
            }
        });
    }
    distributeQuestions() {
        const easy = this.allQuestions.filter(Question => Question.difficulty === "Easy");
        const medium = this.allQuestions.filter(Question => Question.difficulty === "Medium");
        const hard = this.allQuestions.filter(Question => Question.difficulty === "Hard");
        this.questions[0] = easy[Math.floor(Math.random() * 10)];
        do {
            this.questions[1] = easy[Math.floor(Math.random() * 10)];
        } while (this.questions[1] == this.questions[0]);
        this.questions[2] = medium[Math.floor(Math.random() * 10)];
        do {
            this.questions[3] = medium[Math.floor(Math.random() * 10)];
        } while (this.questions[3] == this.questions[2]);
        this.questions[4] = hard[Math.floor(Math.random() * 10)];
        this.questions.sort(() => Math.random() - 0.5);
    }
}
//# sourceMappingURL=question.js.map