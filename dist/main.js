import QuestionManager from './modules/question.js';
import ScoreManager from './modules/scores.js';
import UIManager from './modules/userInterface.js';
const questionManager = new QuestionManager("data/questions.json");
const scoreManager = new ScoreManager();
const uiManager = new UIManager(questionManager, scoreManager);
uiManager.startGame();
//# sourceMappingURL=main.js.map