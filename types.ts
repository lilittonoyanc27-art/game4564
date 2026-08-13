export type TabType =
  | 'guide'
  | 'ex1_text'
  | 'ex3_translate'
  | 'ex4_fill'
  | 'ex5_change'
  | 'game1_sort'
  | 'game2_duel'
  | 'game3_story';

export interface TextBlank {
  id: number;
  verb: string;
  correctAnswer: string;
  alternativeAnswers?: string[];
  tense: 'perfecto' | 'imperfecto';
  ruleArm: string;
  ruleEs: string;
  beforeText: string;
  afterText: string;
}

export interface TranslationItem {
  id: number;
  armenian: string;
  correctSpanish: string[];
  hint: string;
  explanationArm: string;
}

export interface CorrectFormItem {
  id: number;
  sentenceBefore: string;
  verb: string;
  sentenceAfter: string;
  correctAnswer: string;
  tense: 'perfecto' | 'imperfecto';
  marker: string;
  explanationArm: string;
}

export interface ChangeTenseItem {
  id: number;
  original: string;
  promptBefore: string;
  promptAfter: string;
  correctAnswer: string[];
  explanationArm: string;
}

export interface TimeMarker {
  id: string;
  text: string;
  category: 'perfecto' | 'imperfecto';
  meaningArm: string;
  exampleEs: string;
}

export interface QuizQuestion {
  id: number;
  sentence: string; // contains _____
  options: string[];
  correctIndex: number;
  tense: 'perfecto' | 'imperfecto';
  explanationArm: string;
  explanationEs: string;
}

export interface StoryChoice {
  id: number;
  contextEs: string;
  contextArm: string;
  options: {
    text: string;
    isCorrect: boolean;
    tense: 'perfecto' | 'imperfecto';
    feedbackArm: string;
  }[];
}

export interface UserStats {
  ex1Score: number;
  ex1Total: number;
  ex3Score: number;
  ex3Total: number;
  ex4Score: number;
  ex4Total: number;
  ex5Score: number;
  ex5Total: number;
  game1HighScore: number;
  game2HighScore: number;
  game3Completed: boolean;
}
