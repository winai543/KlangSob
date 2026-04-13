import { Exam } from '../types/exam';

export const mockExams: Exam[] = [
  {
    id: 'm1-math-01',
    title: 'คณิตศาสตร์พื้นฐาน ม.1 (ชุดที่ 1)',
    category: 'ม.1',
    type: 'ข้อสอบล่าสุด',
    difficulty: 'ง่าย',
    subject: 'คณิตศาสตร์',
    description: 'ทบทวนเนื้อหาจำนวนเต็ม เศษส่วน และทศนิยม สำหรับเตรียมสอบเข้า ม.1',
    questions: [
      {
        id: 'q1',
        text: 'ค่าของ (-5) + 8 - (-3) เท่ากับเท่าใด',
        options: ['0', '6', '10', '16'],
        correctAnswer: '6',
        explanation: '(-5) + 8 = 3, แล้ว 3 - (-3) = 3 + 3 = 6'
      },
      {
        id: 'q2',
        text: 'ห.ร.ม. ของ 12 และ 18 คือข้อใด',
        options: ['2', '3', '6', '36'],
        correctAnswer: '6',
        explanation: 'ตัวหารร่วมของ 12 คือ 1, 2, 3, 4, 6, 12 และ 18 คือ 1, 2, 3, 6, 9, 18 ตัวหารร่วมที่มากที่สุดคือ 6'
      }
    ]
  },
  {
    id: 'm4-sci-01',
    title: 'วิทยาศาสตร์ ม.4 (ฟิสิกส์เบื้องต้น)',
    category: 'ม.4',
    type: 'ข้อสอบเก่า',
    difficulty: 'ปานกลาง',
    subject: 'วิทยาศาสตร์',
    description: 'เตรียมความพร้อมสายวิทย์-คณิต เน้นเรื่องการเคลื่อนที่และแรง',
    questions: [
      {
        id: 'q1',
        text: 'หน่วยของแรงในระบบ SI คืออะไร',
        options: ['จูล', 'วัตต์', 'นิวตัน', 'พาสคัล'],
        correctAnswer: 'นิวตัน',
        explanation: 'แรงมีหน่วยเป็นนิวตัน (N) ตามกฎของนิวตัน'
      }
    ]
  },
  {
    id: 'uni-eng-01',
    title: 'English for University Entrance (TGAT)',
    category: 'มหาวิทยาลัย',
    type: 'ข้อสอบล่าสุด',
    difficulty: 'ยาก',
    subject: 'ภาษาอังกฤษ',
    description: 'Practice English proficiency for TGAT/A-Level exams.',
    questions: [
      {
        id: 'q1',
        text: 'Choose the correct word: She _______ to the gym every morning.',
        options: ['go', 'goes', 'going', 'gone'],
        correctAnswer: 'goes',
        explanation: 'Present Simple Tense with third-person singular subject (She) requires "goes".'
      }
    ]
  },
  {
    id: 'm1-sci-01',
    title: 'วิทยาศาสตร์ ม.1 (สารรอบตัว)',
    category: 'ม.1',
    type: 'ข้อสอบเก่า',
    difficulty: 'ง่าย',
    subject: 'วิทยาศาสตร์',
    description: 'สมบัติของสาร การจำแนกสาร และการเปลี่ยนแปลงของสาร',
    questions: [
      {
        id: 'q1',
        text: 'ข้อใดเป็นสมบัติทางเคมีของสาร',
        options: ['การละลายน้ำ', 'การนำไฟฟ้า', 'การเกิดสนิม', 'จุดเดือด'],
        correctAnswer: 'การเกิดสนิม',
        explanation: 'การเกิดสนิมเป็นการเปลี่ยนแปลงที่ทำให้เกิดสารใหม่ที่มีสมบัติแตกต่างจากเดิม'
      }
    ]
  },
  {
    id: 'm4-math-01',
    title: 'คณิตศาสตร์ ม.4 (เซต)',
    category: 'ม.4',
    type: 'ข้อสอบล่าสุด',
    difficulty: 'ปานกลาง',
    subject: 'คณิตศาสตร์',
    description: 'พื้นฐานเรื่องเซต สับเซต และเพาเวอร์เซต',
    questions: [
      {
        id: 'q1',
        text: 'ถ้า A = {1, 2, {3}} แล้วจำนวนสมาชิกของ A คือเท่าใด',
        options: ['2', '3', '4', '5'],
        correctAnswer: '3',
        explanation: 'สมาชิกของ A คือ 1, 2 และ {3} รวมเป็น 3 ตัว'
      }
    ]
  }
];
