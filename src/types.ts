export enum Color {
  GREEN = 'GREEN',
  BLUE = 'BLUE',
  RED = 'RED',
  BLACK = 'BLACK',
}

export enum Support {
  SKI = 'SKI',
  SNOWBOARD = 'SNOWBOARD',
}

export enum TypeCourse {
  COLLECTIVE_CHILDREN = 'COLLECTIVE_CHILDREN',
  COLLECTIVE_ADULT = 'COLLECTIVE_ADULT',
  INDIVIDUAL = 'INDIVIDUAL',
}

export enum TypeSubscription {
  ANNUAL = 'ANNUAL',
  MONTHLY = 'MONTHLY',
  SEMESTRIEL = 'SEMESTRIEL',
}

export interface Course {
  numCourse: number;
  level: number;
  typeCourse: TypeCourse;
  support: Support;
  price: number;
  timeSlot: number;
}

export interface Instructor {
  numInstructor: number;
  firstName: string;
  lastName: string;
  dateOfHire: string; // YYYY-MM-DD
  courses: Course[];
}

export interface Subscription {
  numSub: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  price: number;
  typeSub: TypeSubscription;
}

export interface Registration {
  numRegistration: number;
  numWeek: number;
  skierId?: number;
  courseId?: number;
}

export interface Skier {
  numSkier: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string; // YYYY-MM-DD
  city: string;
  subscription: Subscription | null;
  pisteIds: number[];
  registrations: Registration[];
}

export interface Piste {
  numPiste: number;
  namePiste: string;
  color: Color;
  length: number;
  slope: number;
}
