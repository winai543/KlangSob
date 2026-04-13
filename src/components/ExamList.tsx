import { Exam } from '../types/exam';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { BookOpen, Clock, ChevronRight, Printer } from 'lucide-react';
import { motion } from 'motion/react';

interface ExamListProps {
  exams: Exam[];
  onSelect: (exam: Exam) => void;
  onPrint: (exam: Exam) => void;
}

export function ExamList({ exams, onSelect, onPrint }: ExamListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {exams.map((exam, index) => (
        <motion.div
          key={exam.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ y: -5 }}
          className="h-full"
        >
          <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-slate-200 group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100 font-bold px-2.5 py-0.5">
                    {exam.category}
                  </Badge>
                  <Badge variant="outline" className="text-slate-500 border-slate-200 bg-white font-medium">
                    {exam.subject}
                  </Badge>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPrint(exam);
                  }}
                  title="พิมพ์ข้อสอบ"
                >
                  <Printer className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex gap-2 mb-3">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${
                  exam.type === 'ข้อสอบล่าสุด' 
                  ? 'border-green-200 bg-green-50 text-green-700' 
                  : 'border-amber-200 bg-amber-50 text-amber-700'
                }`}>
                  {exam.type}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${
                  exam.difficulty === 'ง่าย' 
                  ? 'border-green-200 bg-green-50 text-green-700' 
                  : exam.difficulty === 'ปานกลาง'
                  ? 'border-amber-200 bg-amber-50 text-amber-700'
                  : 'border-red-200 bg-red-50 text-red-700'
                }`}>
                  {exam.difficulty}
                </span>
              </div>
              
              <CardTitle className="text-xl font-black leading-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                {exam.title}
              </CardTitle>
              <CardDescription className="line-clamp-2 mt-2 text-slate-500 leading-relaxed">
                {exam.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-grow pb-6">
              <div className="flex items-center gap-5 text-sm font-medium text-slate-600">
                <div className="flex items-center gap-1.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-slate-500" />
                  </div>
                  <span>{exam.questions.length} ข้อ</span>
                </div>
                {exam.timeLimit && (
                  <div className="flex items-center gap-1.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-slate-500" />
                    </div>
                    <span>{exam.timeLimit} นาที</span>
                  </div>
                )}
              </div>
            </CardContent>

            <CardFooter className="pt-6 pb-6 px-6 border-t border-slate-50">
              <Button 
                className="w-full h-11 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-xl transition-all duration-300 group-hover:shadow-md" 
                onClick={() => onSelect(exam)}
              >
                เริ่มทำข้อสอบ
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
