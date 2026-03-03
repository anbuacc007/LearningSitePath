export interface Instructor {
  id: string;
  name: string;
  bio: string;
  photoUrl: string;
}

export interface Batch {
  id: string;
  courseId: string;
  name: string;
  startDate: string;
  endDate: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  schedule: string;
  fee: string;
  batches: Batch[];
  instructorId: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface OrganizationInfo {
  name: string;
  description: string;
  mission: string;
  instructors: Instructor[];
}
