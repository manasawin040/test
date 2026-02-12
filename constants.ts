
import { User, Offense } from './types';

export const DEPARTMENTS = [
  'ช่างยนต์', 'ช่างไฟฟ้า', 'ช่างอิเล็กทรอนิกส์', 'ช่างก่อสร้าง', 
  'ช่างกลโรงงาน', 'เทคโนโลยีสารสนเทศ', 'การบัญชี', 'การตลาด'
];

// วาง URL ของ Google Apps Script ที่ Deploy แล้วที่นี่ เพื่อให้ระบบเชื่อมต่ออัตโนมัติ
export const DEFAULT_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'; 

export const INITIAL_USERS: User[] = [
  { id: '1', studentId: '66001', name: 'สมชาย รักเรียน', score: 100, department: 'ช่างยนต์', level: 'ปวช.', year: 1 },
  { id: '2', studentId: '66002', name: 'สมหญิง ขยันดี', score: 100, department: 'การบัญชี', level: 'ปวส.', year: 2 },
  { id: '3', studentId: '66003', name: 'วิชัย กล้าหาญ', score: 100, department: 'เทคโนโลยีสารสนเทศ', level: 'ปวช.', year: 3 },
];

export const INITIAL_OFFENSES: Offense[] = [
  { id: 'o1', description: 'มาสายเกิน 15 นาที', penalty: 5 },
  { id: 'o2', description: 'ไม่สวมเครื่องแบบ', penalty: 10 },
  { id: 'o3', description: 'ใช้อุปกรณ์สื่อสารในเวลาเรียน', penalty: 15 },
  { id: 'o4', description: 'ทะเลาะวิวาท', penalty: 50 },
  { id: 'o5', description: 'ทำลายทรัพย์สิน', penalty: 30 },
];

export const STORAGE_KEYS = {
  USERS: 'penalty_users_v4',
  OFFENSES: 'penalty_offenses_v4',
  LOGS: 'penalty_logs_v4',
  ADMINS: 'penalty_admins_v4',
  SESSION: 'penalty_session_v4',
  SCRIPT_URL: 'penalty_script_url_v4'
};
