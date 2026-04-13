import { useState, useEffect } from 'react';
import { Exam, ExamResult } from './types/exam';
import { mockExams } from './data/mockExams';
import { getResults } from './lib/storage';
import { ExamList } from './components/ExamList';
import { ExamPlayer } from './components/ExamPlayer';
import { HistoryList } from './components/HistoryList';
import { ExamReview } from './components/ExamReview';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { GraduationCap, BookOpen, History as HistoryIcon, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [reviewingResult, setReviewingResult] = useState<ExamResult | null>(null);
  const [printingExam, setPrintingExam] = useState<Exam | null>(null);
  const [results, setResults] = useState<ExamResult[]>([]);
  const [activeTab, setActiveTab] = useState('exams');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'ข้อสอบเก่า' | 'ข้อสอบล่าสุด'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'ง่าย' | 'ปานกลาง' | 'ยาก'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  useEffect(() => {
    setResults(getResults());
  }, [activeTab, selectedExam]);

  const categories = ['all', ...new Set(mockExams.map(e => e.category))];
  const subjects = ['all', ...new Set(mockExams.map(e => e.subject))];

  const filteredExams = mockExams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         exam.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || exam.type === selectedType;
    const matchesDifficulty = selectedDifficulty === 'all' || exam.difficulty === selectedDifficulty;
    const matchesCategory = selectedCategory === 'all' || exam.category === selectedCategory;
    const matchesSubject = selectedSubject === 'all' || exam.subject === selectedSubject;
    
    return matchesSearch && matchesType && matchesDifficulty && matchesCategory && matchesSubject;
  });

  const handleRefreshResults = () => {
    setResults(getResults());
  };

  const handleRetryFromHistory = (examId: string) => {
    const exam = mockExams.find(e => e.id === examId);
    if (exam) {
      setSelectedExam(exam);
    }
  };

  const handleViewDetails = (result: ExamResult) => {
    setReviewingResult(result);
  };

  const handlePrint = (exam: Exam) => {
    setPrintingExam(exam);
    // Wait for state to update and render the print area
    setTimeout(() => {
      window.print();
      setPrintingExam(null);
    }, 100);
  };

  if (selectedExam) {
    return (
      <div className="min-h-screen bg-slate-50">
        <ExamPlayer 
          exam={selectedExam} 
          onClose={() => setSelectedExam(null)} 
        />
      </div>
    );
  }

  if (reviewingResult) {
    const exam = mockExams.find(e => e.id === reviewingResult.examId);
    if (exam) {
      return (
        <div className="min-h-screen bg-slate-50">
          <ExamReview 
            exam={exam} 
            result={reviewingResult} 
            onClose={() => setReviewingResult(null)} 
          />
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Printable Area (Hidden by default) */}
      {printingExam && (
        <div className="print-only p-10 font-sans text-slate-900">
          <div className="text-center border-b-2 border-slate-900 pb-6 mb-10">
            <h1 className="text-3xl font-bold mb-2">{printingExam.title}</h1>
            <p className="text-slate-600">
              ระดับ: {printingExam.category} | วิชา: {printingExam.subject} | จำนวน: {printingExam.questions.length} ข้อ
            </p>
          </div>
          
          <div className="space-y-10">
            {printingExam.questions.map((q, i) => (
              <div key={q.id} className="break-inside-avoid">
                <p className="text-lg font-bold mb-4">ข้อที่ {i + 1}: {q.text}</p>
                <div className="grid grid-cols-2 gap-4 ml-6">
                  {q.options?.map((opt, j) => (
                    <div key={j} className="border border-slate-300 p-3 rounded flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-slate-400 rounded-full"></div>
                      <span>{opt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-20 pt-6 border-t border-slate-200 text-center text-slate-400 text-sm">
            พิมพ์จาก คลังสอบ (KlangSob) - แพลตฟอร์มฝึกทำข้อสอบออนไลน์
          </div>
        </div>
      )}

      <div className="no-print">
        {/* Header */}
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-black tracking-tight text-slate-900">
                คลังสอบ <span className="text-blue-600">(KlangSob)</span>
              </h1>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => setActiveTab('exams')}
                className={`text-sm font-medium transition-colors ${activeTab === 'exams' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
              >
                คลังข้อสอบ
              </button>
              <button 
                onClick={() => setActiveTab('history')}
                className={`text-sm font-medium transition-colors ${activeTab === 'history' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
              >
                ประวัติของฉัน
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <TabsList className="bg-white border p-1 h-12">
                <TabsTrigger value="exams" className="px-6 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
                  <BookOpen className="w-4 h-4 mr-2" />
                  คลังข้อสอบ
                </TabsTrigger>
                <TabsTrigger value="history" className="px-6 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
                  <HistoryIcon className="w-4 h-4 mr-2" />
                  ประวัติการทำ
                </TabsTrigger>
              </TabsList>

              {activeTab === 'exams' && (
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="ค้นหาข้อสอบหรือวิชา..."
                    className="w-full pl-10 pr-4 py-2 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              <TabsContent value="exams" className="mt-0 focus-visible:outline-none">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="mb-8 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                      <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">เตรียมตัวสอบให้พร้อม</h2>
                        <p className="text-slate-500">เลือกข้อสอบที่คุณต้องการฝึกฝนจากคลังข้อสอบคุณภาพ</p>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                          <button
                            onClick={() => setSelectedType('all')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                              selectedType === 'all' 
                              ? 'bg-white text-blue-600 shadow-sm' 
                              : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            ทั้งหมด
                          </button>
                          <button
                            onClick={() => setSelectedType('ข้อสอบล่าสุด')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                              selectedType === 'ข้อสอบล่าสุด' 
                              ? 'bg-white text-blue-600 shadow-sm' 
                              : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            ล่าสุด
                          </button>
                          <button
                            onClick={() => setSelectedType('ข้อสอบเก่า')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                              selectedType === 'ข้อสอบเก่า' 
                              ? 'bg-white text-blue-600 shadow-sm' 
                              : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            เก่า
                          </button>
                        </div>

                        <div className="flex bg-slate-100 p-1 rounded-lg">
                          <button
                            onClick={() => setSelectedDifficulty('all')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                              selectedDifficulty === 'all' 
                              ? 'bg-white text-blue-600 shadow-sm' 
                              : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            ทุกระดับ
                          </button>
                          <button
                            onClick={() => setSelectedDifficulty('ง่าย')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                              selectedDifficulty === 'ง่าย' 
                              ? 'bg-white text-green-600 shadow-sm' 
                              : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            ง่าย
                          </button>
                          <button
                            onClick={() => setSelectedDifficulty('ปานกลาง')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                              selectedDifficulty === 'ปานกลาง' 
                              ? 'bg-white text-amber-600 shadow-sm' 
                              : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            กลาง
                          </button>
                          <button
                            onClick={() => setSelectedDifficulty('ยาก')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                              selectedDifficulty === 'ยาก' 
                              ? 'bg-white text-red-600 shadow-sm' 
                              : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            ยาก
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[10px] uppercase font-bold text-slate-400 ml-1">ระดับชั้น</span>
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                          {categories.map(cat => (
                            <button
                              key={cat}
                              onClick={() => setSelectedCategory(cat)}
                              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                                selectedCategory === cat 
                                ? 'bg-white text-blue-600 shadow-sm' 
                                : 'text-slate-500 hover:text-slate-700'
                              }`}
                            >
                              {cat === 'all' ? 'ทั้งหมด' : cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <span className="text-[10px] uppercase font-bold text-slate-400 ml-1">วิชา</span>
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                          {subjects.map(sub => (
                            <button
                              key={sub}
                              onClick={() => setSelectedSubject(sub)}
                              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                                selectedSubject === sub 
                                ? 'bg-white text-blue-600 shadow-sm' 
                                : 'text-slate-500 hover:text-slate-700'
                              }`}
                            >
                              {sub === 'all' ? 'ทั้งหมด' : sub}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <ExamList 
                    exams={filteredExams} 
                    onSelect={(exam) => setSelectedExam(exam)} 
                    onPrint={handlePrint}
                  />

                  {filteredExams.length === 0 && (
                    <div className="text-center py-20">
                      <p className="text-slate-400">ไม่พบข้อสอบที่คุณค้นหา</p>
                    </div>
                  )}
                </motion.div>
              </TabsContent>

              <TabsContent value="history" className="mt-0 focus-visible:outline-none">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <HistoryList 
                    results={results} 
                    onRefresh={handleRefreshResults}
                    onRetry={handleRetryFromHistory}
                    onViewDetails={handleViewDetails}
                  />
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-slate-900">คลังสอบ (KlangSob)</span>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} แพลตฟอร์มฝึกทำข้อสอบออนไลน์เพื่อเด็กไทย
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
