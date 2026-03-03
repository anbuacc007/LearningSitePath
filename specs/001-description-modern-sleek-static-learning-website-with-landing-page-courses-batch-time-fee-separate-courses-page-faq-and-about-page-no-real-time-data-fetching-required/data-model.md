# Data Model: Static Learning Website

## Entity: Course
- id: string
- name: string
- description: string
- schedule: string (e.g., "Mon/Wed/Fri 6-8pm")
- fee: string (e.g., "$200")
- batches: [Batch]
- instructorId: string

## Entity: Batch
- id: string
- courseId: string
- name: string (e.g., "Batch A")
- startDate: string (ISO date)
- endDate: string (ISO date)

## Entity: Instructor
- id: string
- name: string
- bio: string
- photoUrl: string

## Entity: FAQ
- id: string
- question: string
- answer: string

## Relationships
- Course has many Batches
- Course has one Instructor
- FAQ is standalone

## Validation Rules
- All fields required unless noted
- Fee must be a valid currency string
- Dates must be valid ISO strings
