import { useState } from 'react';
import { Exam, ExamResult } from '../types/exam';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, Info, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExamReviewProps {
  exam: Exam;
  result: ExamResult;
  onClose: () => void;
}

export function ExamReview({ exam, result, onClose }: ExamReviewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const q = exam.questions[currentIndex];
  const userAnswer = result.answers[q.id];
  const isCorrect = userAnswer === q.correctAnswer;

  const handleNext = () => {
    if (currentIndex < exam.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <div className="mb-8 flex items-center justify-between">
        <Button variant="ghost" onClick={onClose} className="gap-2 text-slate-500 hover:text-slate-900">
          <ArrowLeft className="w-4 h-4" />
          กลับไปที่ประวัติ
        </Button>
        <div className="text-right">
          <h2 className="text-xl font-bold text-slate-900">{exam.title}</h2>
          <p className="text-sm text-slate-500">คะแนนของคุณ: {result.score} / {result.total}</p>
        </div>
      </div>

      {/* Navigation Grid */}
      <div className="mb-8 p-4 bg-white border rounded-2xl shadow-sm">
        <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">แผนผังคำตอบ</p>
        <div className="flex flex-wrap justify-center gap-2">
          {exam.questions.map((question, idx) => {
            const isAnsCorrect = result.answers[question.id] === question.correctAnswer;
            return (
              <button
                key={question.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-10 h-10 rounded-lg text-sm font-bold transition-all border-2 relative ${
                  currentIndex === idx
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md scale-110 z-10'
                  : isAnsCorrect
                  ? 'bg-green-50 border-green-200 text-green-600'
                  : 'bg-red-50 border-red-200 text-red-600'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className={`shadow-md border-2 ${isCorrect ? 'border-green-100' : 'border-red-100'}`}>
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge className={isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                  ข้อที่ {currentIndex + 1} {isCorrect ? '(ถูกต้อง)' : '(ผิด)'}
                </Badge>
              </div>
              <CardTitle className="text-xl leading-relaxed text-slate-900">
                {q.text}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {q.options?.map((option, optIdx) => {
                  const isUserChoice = option === userAnswer;
                  const isCorrectChoice = option === q.correctAnswer;
                  
                  return (
                    <div 
                      key={`${option}-${optIdx}`}
                      className={`p-4 rounded-xl border-2 flex items-center justify-between transition-all ${
                        isCorrectChoice ? 'border-green-500 bg-green-50 text-green-800 font-bold' :
                        isUserChoice && !isCorrect ? 'border-red-500 bg-red-50 text-red-800' :
                        'border-slate-100 bg-slate-50 text-slate-400'
                      }`}
                    >
                      <span className="flex-1">{option}</span>
                      {isCorrectChoice && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                      {isUserChoice && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                    </div>
                  );
                })}
              </div>

              {q.explanation && (
                <div className="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <Info className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-blue-900 uppercase tracking-wider mb-1">คำอธิบายเฉลย</p>
                    <p className="text-sm text-blue-800 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="w-32"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                ก่อนหน้า
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={currentIndex === exam.questions.length - 1}
                className="w-32"
              >
                ถัดไป
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 text-center text-sm text-slate-400">
        ข้อที่ {currentIndex + 1} จาก {exam.questions.length}
      </div>
    </div>
  );
}
