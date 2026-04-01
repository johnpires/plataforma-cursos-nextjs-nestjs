export interface User {
  id: string;
  email: string;
  name: string;
  role: 'STUDENT' | 'ADMIN';
}

export interface Lesson {
  id: string;
  title: string;
  isFree: boolean;
  duration?: number;
  videoKey?: string;
  position: number;
}

export interface Module {
  id: string;
  title: string;
  position: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description?: string;
  coverImage?: string;
  price: number;
  published: boolean;
  modules: Module[];
}

export interface Enrollment {
  id: string;
  courseId: string;
  userId: string;
  course: Course;
  createdAt: string;
}

export interface Progress {
  id: string;
  lessonId: string;
  completed: boolean;
  watchedAt: string;
}

export interface CourseProgress {
  totalLessons: number;
  completedLessons: number;
  percentage: number;
}
