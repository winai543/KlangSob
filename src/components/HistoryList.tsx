import { useState } from 'react';
import { ExamResult } from '../types/exam';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { History, Calendar, Award, Trash2, ChevronDown, ChevronUp, CheckCircle2, XCircle, Info } from 'lucide-react';
import { Button } from './ui/button';
import { clearHistory } from '../lib/storage';
import { mockExams } from '../data/mockExams';
import { motion, AnimatePresence } from 'motion/react';

interface HistoryListProps {
  results: ExamResult[];
  onRefresh: () => void;
  onRetry: (examId: string) => void;
  onViewDetails: (result: ExamResult) => void;
}

export function HistoryList({ results, onRefresh, onRetry, onViewDetails }: HistoryListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const totalPages = Math.ceil(results.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedResults = results.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleClear = () => {
    if (confirm('คุณต้องการลบประวัติทั้งหมดใช่หรือไม่?')) {
      clearHistory();
      onRefresh();
    }
  };

  if (results.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
        <History className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-slate-600">ยังไม่มีประวัติการทำข้อสอบ</h3>
        <p className="text-slate-400">เริ่มทำข้อสอบเพื่อเก็บคะแนนของคุณได้เลย!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <History className="w-6 h-6 text-blue-500" />
          ประวัติการทำข้อสอบ
        </h2>
        <Button variant="ghost" size="sm" onClick={handleClear} className="text-slate-400 hover:text-red-500">
          <Trash2 className="w-4 h-4 mr-2" />
          ล้างประวัติ
        </Button>
      </div>

      <div className="grid gap-4">
        {paginatedResults.map((result) => {
          const percentage = Math.round((result.score / result.total) * 100);
          return (
            <Card key={result.id} className="hover:border-blue-200 transition-colors overflow-hidden">
              <CardHeader className="py-4 px-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-grow">
                    <CardTitle className="text-lg font-bold mb-1">{result.examTitle}</CardTitle>
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(result.date).toLocaleDateString('th-TH', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8 sm:gap-12">
                    {/* Score Column */}
                    <div className="text-center min-w-[80px]">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">คะแนน</p>
                      <div className="text-xl font-black text-slate-700">
                        {result.score} <span className="text-sm text-slate-400 font-normal">/ {result.total}</span>
                      </div>
                    </div>

                    {/* Percentage Column */}
                    <div className="text-center min-w-[80px]">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">เปอร์เซ็นต์</p>
                      <div className={`text-xl font-black ${
                        percentage >= 80 ? 'text-green-600' :
                        percentage >= 50 ? 'text-blue-600' :
                        'text-red-500'
                      }`}>
                        {percentage}%
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="hidden md:block">
                      <Badge 
                        variant={percentage >= 50 ? 'secondary' : 'outline'}
                        className={percentage >= 50 ? 'bg-green-50 text-green-700 border-green-100' : 'text-red-500 border-red-100 bg-red-50'}
                      >
                        {percentage >= 50 ? 'ผ่าน' : 'ไม่ผ่าน'}
                      </Badge>
                    </div>

                    {/* Retry Button */}
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => onViewDetails(result)}
                        className="text-slate-500 hover:text-blue-600"
                      >
                        ดูเฉลย
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => onRetry(result.examId)}
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                      >
                        ทำอีกครั้ง
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10 pb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="w-24"
          >
            ก่อนหน้า
          </Button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 ${currentPage === page ? 'bg-blue-600' : 'text-slate-500'}`}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="w-24"
          >
            ถัดไป
          </Button>
        </div>
      )}
    </div>
  );
}
