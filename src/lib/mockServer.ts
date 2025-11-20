/**
 * Mock Server для разработки
 * Симулирует API endpoints без реального бэкенда
 */

export interface Student {
    id: number;
    name: string;
    age: number;
    grade: number;
    class: string;
    email: string;
    role: "student";
    riskLevel?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    lastSurveyDate?: Date;
  }
  
  export interface Psychologist {
    id: number;
    name: string;
    email: string;
    role: "psychologist";
    specialization?: string;
  }
  
  export interface Admin {
    id: number;
    name: string;
    email: string;
    role: "admin";
  }
  
  export type User = Student | Psychologist | Admin;
  
  // Mock данные: студенты
  export const mockStudents: Student[] = [
    {
      id: 1,
      name: "Асель Нурланова",
      age: 17,
      grade: 11,
      class: "Б",
      email: "asel@example.com",
      role: "student",
      riskLevel: "HIGH",
      lastSurveyDate: new Date("2025-03-15"),
    },
    {
      id: 2,
      name: "Данияр Сатпаев",
      age: 16,
      grade: 10,
      class: "А",
      email: "daniyar@example.com",
      role: "student",
      riskLevel: "MEDIUM",
      lastSurveyDate: new Date("2025-03-12"),
    },
    {
      id: 3,
      name: "Айгерим Токаева",
      age: 15,
      grade: 9,
      class: "В",
      email: "aigerim@example.com",
      role: "student",
      riskLevel: "LOW",
      lastSurveyDate: new Date("2025-03-10"),
    },
    {
      id: 4,
      name: "Ерасыл Мамбетов",
      age: 17,
      grade: 11,
      class: "А",
      email: "yerasyl@example.com",
      role: "student",
      riskLevel: "CRITICAL",
      lastSurveyDate: new Date("2025-03-14"),
    },
    {
      id: 5,
      name: "Жанар Абдуллина",
      age: 16,
      grade: 10,
      class: "Б",
      email: "zhanar@example.com",
      role: "student",
      riskLevel: "MEDIUM",
      lastSurveyDate: new Date("2025-03-11"),
    },
  ];
  
  // Mock данные: психологи
  export const mockPsychologists: Psychologist[] = [
    {
      id: 101,
      name: "Алия Ибраева",
      email: "aliya@school.kz",
      role: "psychologist",
      specialization: "Детская и подростковая психология",
    },
  ];
  
  // Mock данные: администраторы
  export const mockAdmins: Admin[] = [
    {
      id: 201,
      name: "Администратор",
      email: "admin@school.kz",
      role: "admin",
    },
  ];
  
  // Mock API: Login
  export function mockLogin(email: string, password: string): User | null {
    // Для демо: любой пароль подходит
    const allUsers: User[] = [...mockStudents, ...mockPsychologists, ...mockAdmins];
    return allUsers.find((u) => u.email === email) || null;
  }
  
  // Mock API: Get Students (для психолога)
  export function mockGetStudents(): Student[] {
    return mockStudents;
  }
  
  // Mock API: Get Student by ID
  export function mockGetStudent(id: number): Student | null {
    return mockStudents.find((s) => s.id === id) || null;
  }
  
  // Mock API: Create user
  export function mockCreateUser(userData: Partial<User>): User {
    const newId = Math.max(...mockStudents.map((s) => s.id)) + 1;
    const newUser: any = {
      id: newId,
      ...userData,
    };
    return newUser;
  }
  
  // Mock API: Update student risk level
  export function mockUpdateStudentRisk(
    studentId: number,
    riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
  ): boolean {
    const student = mockStudents.find((s) => s.id === studentId);
    if (student) {
      student.riskLevel = riskLevel;
      return true;
    }
    return false;
  }
  
  // Mock API: Психолог добавляет заметку
  export interface PsychologistNote {
    id: string;
    studentId: number;
    psychologistId: number;
    content: string;
    createdAt: Date;
  }
  
  const mockNotes: PsychologistNote[] = [];
  
  export function mockAddNote(note: Omit<PsychologistNote, "id" | "createdAt">): PsychologistNote {
    const newNote: PsychologistNote = {
      id: Date.now().toString(),
      ...note,
      createdAt: new Date(),
    };
    mockNotes.push(newNote);
    return newNote;
  }
  
  export function mockGetNotes(studentId: number): PsychologistNote[] {
    return mockNotes.filter((n) => n.studentId === studentId);
  }
  
  // Mock API: Alerts
  export interface Alert {
    id: string;
    studentId: number;
    type: "crisis" | "high_risk" | "survey_overdue";
    message: string;
    createdAt: Date;
    resolved: boolean;
  }
  
  const mockAlerts: Alert[] = [
    {
      id: "alert_1",
      studentId: 4,
      type: "crisis",
      message: "Обнаружены кризисные сообщения в чате",
      createdAt: new Date("2025-03-15T14:30:00"),
      resolved: false,
    },
    {
      id: "alert_2",
      studentId: 1,
      type: "high_risk",
      message: "Высокий уровень риска по результатам опроса",
      createdAt: new Date("2025-03-15T10:00:00"),
      resolved: false,
    },
  ];
  
  export function mockGetAlerts(): Alert[] {
    return mockAlerts.filter((a) => !a.resolved);
  }
  
  export function mockResolveAlert(alertId: string): boolean {
    const alert = mockAlerts.find((a) => a.id === alertId);
    if (alert) {
      alert.resolved = true;
      return true;
    }
    return false;
  }
  
  export function mockCreateCrisisAlert(studentId: number, message: string): Alert {
    const newAlert: Alert = {
      id: `alert_${Date.now()}`,
      studentId,
      type: "crisis",
      message,
      createdAt: new Date(),
      resolved: false,
    };
    mockAlerts.push(newAlert);
    return newAlert;
  }
  