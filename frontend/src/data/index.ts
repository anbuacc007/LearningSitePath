import {
  Course,
  Instructor,
  FAQItem,
  OrganizationInfo,
} from '../types';

export const instructors: Instructor[] = [
  {
    id: 'inst-001',
    name: 'Dr. Sarah Johnson',
    bio: 'Expert in web development with 15+ years of industry experience. Passionate about teaching modern technologies.',
    photoUrl: '/instructors/sarah.jpg',
  },
  {
    id: 'inst-002',
    name: 'Mark Chen',
    bio: 'Full-stack developer and course designer. Specializes in React and Node.js applications.',
    photoUrl: '/instructors/mark.jpg',
  },
  {
    id: 'inst-003',
    name: 'Emily Rodriguez',
    bio: 'UX/UI specialist with a focus on accessible web design and modern CSS techniques.',
    photoUrl: '/instructors/emily.jpg',
  },
];

export const courses: Course[] = [
  {
    id: 'course-001',
    name: 'React Fundamentals',
    description: 'Learn React from scratch with modern hooks and functional components.',
    schedule: 'Mon, Wed, Fri 6-8pm',
    fee: '$299',
    instructorId: 'inst-001',
    batches: [
      {
        id: 'batch-001-a',
        courseId: 'course-001',
        name: 'Batch A',
        startDate: '2026-03-01',
        endDate: '2026-04-30',
      },
      {
        id: 'batch-001-b',
        courseId: 'course-001',
        name: 'Batch B',
        startDate: '2026-04-15',
        endDate: '2026-06-14',
      },
    ],
  },
  {
    id: 'course-002',
    name: 'JavaScript Essentials',
    description: 'Master JavaScript fundamentals, ES6+ features, and best practices for modern web development.',
    schedule: 'Tue, Thu 7-9pm',
    fee: '$249',
    instructorId: 'inst-001',
    batches: [
      {
        id: 'batch-002-a',
        courseId: 'course-002',
        name: 'Batch A',
        startDate: '2026-02-15',
        endDate: '2026-04-15',
      },
    ],
  },
  {
    id: 'course-003',
    name: 'Web Design Masterclass',
    description: 'Create beautiful, responsive websites with modern CSS, Tailwind, and accessibility best practices.',
    schedule: 'Sat 10am-12pm',
    fee: '$279',
    instructorId: 'inst-003',
    batches: [
      {
        id: 'batch-003-a',
        courseId: 'course-003',
        name: 'Batch A',
        startDate: '2026-03-08',
        endDate: '2026-05-08',
      },
      {
        id: 'batch-003-b',
        courseId: 'course-003',
        name: 'Batch B',
        startDate: '2026-05-10',
        endDate: '2026-07-10',
      },
    ],
  },
  {
    id: 'course-004',
    name: 'Full-Stack Development',
    description: 'Build complete web applications with React, Node.js, and databases. From frontend to backend.',
    schedule: 'Mon, Wed, Fri 6:30-9:30pm',
    fee: '$399',
    instructorId: 'inst-002',
    batches: [
      {
        id: 'batch-004-a',
        courseId: 'course-004',
        name: 'Batch A',
        startDate: '2026-03-01',
        endDate: '2026-06-30',
      },
    ],
  },
  {
    id: 'course-005',
    name: 'TypeScript for JavaScript Developers',
    description: 'Learn TypeScript to write more maintainable, scalable JavaScript codebases.',
    schedule: 'Wed, Fri 7-8:30pm',
    fee: '$199',
    instructorId: 'inst-002',
    batches: [
      {
        id: 'batch-005-a',
        courseId: 'course-005',
        name: 'Batch A',
        startDate: '2026-02-19',
        endDate: '2026-04-19',
      },
    ],
  },
  {
    id: 'course-006',
    name: 'Advanced CSS & Animations',
    description: 'Master advanced CSS techniques, animations, and create stunning visual effects.',
    schedule: 'Tue, Thu 6:30-8pm',
    fee: '$229',
    instructorId: 'inst-003',
    batches: [
      {
        id: 'batch-006-a',
        courseId: 'course-006',
        name: 'Batch A',
        startDate: '2026-03-04',
        endDate: '2026-04-04',
      },
    ],
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-001',
    question: 'Do I need prior programming experience?',
    answer: 'No, most of our courses are designed for beginners. We do recommend basic computer literacy. Some advanced courses may require prior JavaScript or programming knowledge.',
  },
  {
    id: 'faq-002',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and bank transfers. Flexible payment plans are available for courses over $300.',
  },
  {
    id: 'faq-003',
    question: 'Can I access course materials after the course ends?',
    answer: 'Yes, lifetime access to all course materials is included. You can review videos, code samples, and resources anytime.',
  },
  {
    id: 'faq-004',
    question: 'Is there a certificate upon completion?',
    answer: 'Yes, all completed courses receive a certificate of completion. Certificates can be shared on LinkedIn and professional profiles.',
  },
  {
    id: 'faq-005',
    question: 'What if I cannot attend all sessions?',
    answer: 'All sessions are recorded. If you miss a live session, you can watch the recording. However, live interaction and Q&A are valuable parts of the learning experience.',
  },
  {
    id: 'faq-006',
    question: 'Is there a refund policy?',
    answer: '30-day money-back guarantee. If you are not satisfied with the course within the first 30 days, we offer a full refund, no questions asked.',
  },
  {
    id: 'faq-007',
    question: 'How long are the courses?',
    answer: 'Course duration varies from 4 to 12 weeks depending on the course. Each course page lists the specific duration for each batch.',
  },
  {
    id: 'faq-008',
    question: 'Can I upgrade to a different batch?',
    answer: 'Yes, you can switch to a different batch at no additional cost if spots are available. Contact support to arrange the change.',
  },
  {
    id: 'faq-009',
    question: 'What is the class size?',
    answer: 'Classes are kept small with a maximum of 20 students per batch to ensure personalized attention and quality interactions.',
  },
  {
    id: 'faq-010',
    question: 'Do you offer corporate training?',
    answer: 'Yes, we offer customized corporate training programs. Contact our sales team for quotes and availability.',
  },
];

export const organizationInfo: OrganizationInfo = {
  name: 'Learning Hub Academy',
  description: 'We are dedicated to making quality education accessible to everyone.',
  mission: 'Empower developers and designers with cutting-edge skills, mentorship, and a supportive community.',
  instructors: instructors,
};
