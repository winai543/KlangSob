import { ExamResult } from '../types/exam';

const STORAGE_KEY = 'exam_hub_results';

export const saveResult = (result: ExamResult) => {
  const results = getResults();
  results.unshift(result);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(results.slice(0, 50))); // Keep last 50
};

export const getResults = (): ExamResult[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const clearHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};
