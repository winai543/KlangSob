import { useState, useEffect } from 'react';
import { Exam, ExamResult } from '../types/exam';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, Info, Timer, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { saveResult } from '../lib/storage';

interface ExamPlayerProps {
  exam: Exam;
  onClose: () => void;
}

export function ExamPlayer({ exam, onClose }: ExamPlayerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState((exam.timeLimit || 30) * 60);

  useEffect(() => {
    if (isSubmitted) return;

    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = exam.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;

  const handleAnswer = (value: string) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsSubmitted(false);
    setTimeLeft((exam.timeLimit || 30) * 60);
  };

  const handleSubmit = () => {
    if (isSubmitted) return;
    setIsSubmitted(true);
    let score = 0;
    exam.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const result: ExamResult = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      examId: exam.id,
      examTitle: exam.title,
      score,
      total: exam.questions.length,
      date: new Date().toISOString(),
      answers
    };

    saveResult(result);
  };

  const score = exam.questions.reduce((acc, q) => acc + (answers[q.id] === q.correctAnswer ? 1 : 0), 0);

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto py-8 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 text-blue-600 mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold mb-2">ทำข้อสอบเสร็จสิ้น!</h2>
          <p className="text-slate-500">คะแนนของคุณคือ</p>
          <div className="text-6xl font-black text-blue-600 my-4">
            {score} <span className="text-2xl text-slate-400">/ {exam.questions.length}</span>
          </div>
          <p className="text-lg font-medium">
            {score === exam.questions.length ? 'ยอดเยี่ยมมาก! เต็มทุกข้อ' : 
             score >= exam.questions.length / 2 ? 'ทำได้ดีแล้ว พยายามต่อไปนะ' : 
             'ลองทบทวนเนื้อหาดูอีกครั้งนะ'}
          </p>
        </motion.div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold border-b pb-2">เฉลยละเอียด</h3>
          {exam.questions.map((q, idx) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            return (
              <Card key={q.id} className={`border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">ข้อที่ {idx + 1}: {q.text}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid gap-2">
                    {q.options?.map((opt, optIdx) => (
                      <div 
                        key={`${opt}-${optIdx}`} 
                        className={`p-3 rounded-md border flex items-center justify-between ${
                          opt === q.correctAnswer ? 'bg-green-50 border-green-200 text-green-800' :
                          opt === userAnswer && !isCorrect ? 'bg-red-50 border-red-200 text-red-800' :
                          'bg-slate-50 border-slate-100 text-slate-600'
                        }`}
                      >
                        <span>{opt}</span>
                        {opt === q.correctAnswer && <CheckCircle2 className="w-4 h-4" />}
                        {opt === userAnswer && !isCorrect && <XCircle className="w-4 h-4" />}
                      </div>
                    ))}
                  </div>
                  {q.explanation && (
                    <div className="mt-4 p-5 bg-slate-50 border border-slate-200 rounded-xl flex gap-4 shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <Info className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-800 mb-1 uppercase tracking-wider">คำอธิบายเฉลย</p>
                        <p className="text-sm text-slate-600 leading-relaxed">{q.explanation}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" variant="outline" onClick={handleRetry} className="gap-2">
            <RotateCcw className="w-5 h-5" />
            ทำใหม่อีกครั้ง
          </Button>
          <Button size="lg" onClick={onClose}>กลับหน้าหลัก</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <div className="mb-8 space-y-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">{exam.title}</h2>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <p>ข้อที่ {currentQuestionIndex + 1} จาก {exam.questions.length}</p>
              <div className={`flex items-center gap-1.5 font-mono font-bold px-2 py-0.5 rounded ${timeLeft < 60 ? 'text-red-500 bg-red-50' : 'text-blue-600 bg-blue-50'}`}>
                <Timer className="w-4 h-4" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" onClick={onClose} className="text-slate-400 hover:text-red-500">
            ยกเลิก
          </Button>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="shadow-md border-slate-200">
            <CardHeader>
              <CardTitle className="text-xl leading-relaxed">
                {currentQuestion.text}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={answers[currentQuestion.id] || ''} 
                onValueChange={handleAnswer}
                className="space-y-3"
              >
                {currentQuestion.options?.map((option, idx) => (
                  <div key={`${option}-${idx}`} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={option} className="peer hidden" />
                    <Label
                      htmlFor={option}
                      className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        answers[currentQuestion.id] === option 
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold' 
                        : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
            <CardFooter className="flex justify-between pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="w-32"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                ก่อนหน้า
              </Button>
              
              {currentQuestionIndex === exam.questions.length - 1 ? (
                <div className="flex flex-col items-end gap-2">
                  <Button 
                    className="bg-green-600 hover:bg-green-700 w-32"
                    onClick={handleSubmit}
                    disabled={Object.keys(answers).length < exam.questions.length}
                  >
                    ส่งคำตอบ
                  </Button>
                  {Object.keys(answers).length < exam.questions.length && (
                    <span className="text-[10px] text-red-500 font-bold animate-pulse">
                      * ยังตอบไม่ครบ (ขาดอีก {exam.questions.length - Object.keys(answers).length} ข้อ)
                    </span>
                  )}
                </div>
              ) : (
                <Button
                  onClick={handleNext}
                  className="w-32"
                >
                  ถัดไป
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>
      
      {/* Question Navigation Grid */}
      <div className="mt-10">
        <div className="flex items-center justify-center gap-4 mb-4">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">แผนผังข้อสอบ</p>
          {Object.keys(answers).length < exam.questions.length && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-[10px] h-7 px-2 text-red-500 hover:text-red-600 hover:bg-red-50 font-bold border border-red-100"
              onClick={() => {
                const firstUnanswered = exam.questions.findIndex(q => !answers[q.id]);
                if (firstUnanswered !== -1) setCurrentQuestionIndex(firstUnanswered);
              }}
            >
              ไปที่ข้อที่ยังไม่ได้ทำ
            </Button>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {exam.questions.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => setCurrentQuestionIndex(idx)}
              className={`w-10 h-10 rounded-lg text-sm font-bold transition-all border-2 relative ${
                currentQuestionIndex === idx
                ? 'bg-blue-600 border-blue-600 text-white shadow-md scale-110 z-10'
                : answers[q.id]
                ? 'bg-blue-50 border-blue-200 text-blue-600'
                : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
              }`}
            >
              {idx + 1}
              {!answers[q.id] && currentQuestionIndex !== idx && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              )}
            </button>
          ))}
        </div>
      </div>
      
      <div className="mt-8 text-center text-sm text-slate-400">
        ตอบแล้ว {Object.keys(answers).length} / {exam.questions.length} ข้อ
      </div>
    </div>
  );
}
