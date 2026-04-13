export type QuestionType = 'multiple-choice' | 'true-false';

export interface Question {
  id: string;
  text: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface Exam {
  id: string;
  title: string;
  category: 'ม.1' | 'ม.4' | 'มหาวิทยาลัย';
  type: 'ข้อสอบเก่า' | 'ข้อสอบล่าสุด';
  difficulty: 'ง่าย' | 'ปานกลาง' | 'ยาก';
  subject: string;
  description: string;
  questions: Question[];
  timeLimit?: number; // in minutes
}

export interface ExamResult {
  id: string;
  examId: string;
  examTitle: string;
  score: number;
  total: number;
  date: string;
  answers: Record<string, string>;
}
