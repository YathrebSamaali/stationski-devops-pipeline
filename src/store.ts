import {
  Color,
  Course,
  Instructor,
  Piste,
  Registration,
  Skier,
  Subscription,
  Support,
  TypeCourse,
  TypeSubscription,
} from './types.js';

// In-memory store replacing MySQL + Spring Data JPA repositories
class SkiStationStore {
  private courses = new Map<number, Course>();
  private instructors = new Map<number, Instructor>();
  private pistes = new Map<number, Piste>();
  private subscriptions = new Map<number, Subscription>();
  private skiers = new Map<number, Skier>();
  private registrations = new Map<number, Registration>();

  private seq = {
    course: 1,
    instructor: 1,
    piste: 1,
    subscription: 1,
    skier: 1,
    registration: 1,
  };

  constructor() {
    this.seed();
  }

  private seed(): void {
    const c1 = this.addCourse({
      level: 1,
      typeCourse: TypeCourse.COLLECTIVE_CHILDREN,
      support: Support.SKI,
      price: 85,
      timeSlot: 9,
    });
    const c2 = this.addCourse({
      level: 3,
      typeCourse: TypeCourse.COLLECTIVE_ADULT,
      support: Support.SNOWBOARD,
      price: 120,
      timeSlot: 11,
    });
    const c3 = this.addCourse({
      level: 5,
      typeCourse: TypeCourse.INDIVIDUAL,
      support: Support.SKI,
      price: 180,
      timeSlot: 14,
    });

    this.addInstructor({
      firstName: 'Lucas',
      lastName: 'Martin',
      dateOfHire: '2020-11-15',
      courses: [c1, c3],
    });
    this.addInstructor({
      firstName: 'Claire',
      lastName: 'Dubois',
      dateOfHire: '2022-01-10',
      courses: [c2],
    });

    const p1 = this.addPiste({
      namePiste: 'Les Sapins',
      color: Color.GREEN,
      length: 1200,
      slope: 12,
    });
    const p2 = this.addPiste({
      namePiste: 'Aigle Blanc',
      color: Color.RED,
      length: 2800,
      slope: 34,
    });
    this.addPiste({
      namePiste: 'Mur des Glaciers',
      color: Color.BLACK,
      length: 3400,
      slope: 48,
    });

    const s1 = this.addSkier({
      firstName: 'Yathreb',
      lastName: 'Samaali',
      dateOfBirth: '1999-05-14',
      city: 'Chamonix',
      subscription: {
        startDate: '2026-01-01',
        price: 750,
        typeSub: TypeSubscription.ANNUAL,
      },
    });
    const s2 = this.addSkier({
      firstName: 'Leo',
      lastName: 'Bernard',
      dateOfBirth: '2014-08-22',
      city: 'Annecy',
      subscription: {
        startDate: '2026-11-01',
        price: 140,
        typeSub: TypeSubscription.MONTHLY,
      },
    });

    this.assignSkierToPiste(s1.numSkier, p2.numPiste);
    this.assignSkierToPiste(s2.numSkier, p1.numPiste);

    this.addRegistrationAndAssignToSkierAndCourse({ numWeek: 4 }, s1.numSkier, c3.numCourse);
    this.addRegistrationAndAssignToSkierAndCourse({ numWeek: 5 }, s2.numSkier, c1.numCourse);
  }

  // Date helpers
  computeEndDate(startDate: string, typeSub: TypeSubscription): string {
    const base = startDate ? new Date(`${startDate}T00:00:00Z`) : new Date();
    if (Number.isNaN(base.getTime())) {
      return startDate;
    }
    switch (typeSub) {
      case TypeSubscription.ANNUAL:
        base.setUTCFullYear(base.getUTCFullYear() + 1);
        break;
      case TypeSubscription.SEMESTRIEL:
        base.setUTCMonth(base.getUTCMonth() + 6);
        break;
      case TypeSubscription.MONTHLY:
        base.setUTCMonth(base.getUTCMonth() + 1);
        break;
    }
    return base.toISOString().slice(0, 10);
  }

  private calculateAge(dateOfBirth: string): number {
    const dob = new Date(`${dateOfBirth}T00:00:00Z`);
    if (Number.isNaN(dob.getTime())) return 18;
    const now = new Date();
    let age = now.getUTCFullYear() - dob.getUTCFullYear();
    const monthDiff = now.getUTCMonth() - dob.getUTCMonth();
    if (monthDiff < 0 || (monthDiff === 0 && now.getUTCDate() < dob.getUTCDate())) {
      age -= 1;
    }
    return age;
  }

  private serializeRegistration(reg: Registration) {
    return {
      numRegistration: reg.numRegistration,
      numWeek: reg.numWeek,
    };
  }

  private serializeSkier(skier: Skier) {
    const regs = Array.from(this.registrations.values())
      .filter((r) => r.skierId === skier.numSkier)
      .map((r) => this.serializeRegistration(r));
    return {
      numSkier: skier.numSkier,
      firstName: skier.firstName,
      lastName: skier.lastName,
      dateOfBirth: skier.dateOfBirth,
      city: skier.city,
      subscription: skier.subscription,
      registrations: regs,
    };
  }

  // Courses
  retrieveAllCourses(): Course[] {
    return Array.from(this.courses.values());
  }

  addCourse(input: Partial<Course>): Course {
    const numCourse = this.seq.course++;
    const course: Course = {
      numCourse,
      level: Number(input.level ?? 1),
      typeCourse: input.typeCourse ?? TypeCourse.INDIVIDUAL,
      support: input.support ?? Support.SKI,
      price: Number(input.price ?? 0),
      timeSlot: Number(input.timeSlot ?? 1),
    };
    this.courses.set(numCourse, course);
    return course;
  }

  updateCourse(input: Partial<Course>): Course | null {
    if (input.numCourse == null) {
      return this.addCourse(input);
    }
    const existing = this.courses.get(Number(input.numCourse));
    const updated: Course = {
      numCourse: Number(input.numCourse),
      level: Number(input.level ?? existing?.level ?? 1),
      typeCourse: input.typeCourse ?? existing?.typeCourse ?? TypeCourse.INDIVIDUAL,
      support: input.support ?? existing?.support ?? Support.SKI,
      price: Number(input.price ?? existing?.price ?? 0),
      timeSlot: Number(input.timeSlot ?? existing?.timeSlot ?? 1),
    };
    this.courses.set(updated.numCourse, updated);
    return updated;
  }

  retrieveCourse(numCourse: number): Course | null {
    return this.courses.get(numCourse) ?? null;
  }

  deleteCourse(numCourse: number): void {
    this.courses.delete(numCourse);
  }

  // Instructors
  retrieveAllInstructors(): Instructor[] {
    return Array.from(this.instructors.values());
  }

  addInstructor(input: Partial<Instructor>): Instructor {
    const numInstructor = this.seq.instructor++;
    const instructor: Instructor = {
      numInstructor,
      firstName: input.firstName ?? '',
      lastName: input.lastName ?? '',
      dateOfHire: input.dateOfHire ?? new Date().toISOString().slice(0, 10),
      courses: Array.isArray(input.courses) ? input.courses : [],
    };
    this.instructors.set(numInstructor, instructor);
    return instructor;
  }

  updateInstructor(input: Partial<Instructor>): Instructor {
    if (input.numInstructor == null) {
      return this.addInstructor(input);
    }
    const existing = this.instructors.get(Number(input.numInstructor));
    const updated: Instructor = {
      numInstructor: Number(input.numInstructor),
      firstName: input.firstName ?? existing?.firstName ?? '',
      lastName: input.lastName ?? existing?.lastName ?? '',
      dateOfHire: input.dateOfHire ?? existing?.dateOfHire ?? new Date().toISOString().slice(0, 10),
      courses: Array.isArray(input.courses) ? input.courses : (existing?.courses ?? []),
    };
    this.instructors.set(updated.numInstructor, updated);
    return updated;
  }

  retrieveInstructor(numInstructor: number): Instructor | null {
    return this.instructors.get(numInstructor) ?? null;
  }

  addInstructorAndAssignToCourse(input: Partial<Instructor>, numCourse: number): Instructor {
    const course = this.courses.get(numCourse) ?? null;
    const courses = course ? [course] : [];
    return this.addInstructor({ ...input, courses });
  }

  // Pistes
  retrieveAllPistes() {
    return Array.from(this.pistes.values()).map((piste) => ({
      ...piste,
      skiers: Array.from(this.skiers.values())
        .filter((s) => s.pisteIds.includes(piste.numPiste))
        .map((s) => this.serializeSkier(s)),
    }));
  }

  addPiste(input: Partial<Piste>): Piste {
    const numPiste = this.seq.piste++;
    const piste: Piste = {
      numPiste,
      namePiste: input.namePiste ?? '',
      color: input.color ?? Color.GREEN,
      length: Number(input.length ?? 0),
      slope: Number(input.slope ?? 0),
    };
    this.pistes.set(numPiste, piste);
    return piste;
  }

  retrievePiste(numPiste: number) {
    const piste = this.pistes.get(numPiste);
    if (!piste) return null;
    return {
      ...piste,
      skiers: Array.from(this.skiers.values())
        .filter((s) => s.pisteIds.includes(piste.numPiste))
        .map((s) => this.serializeSkier(s)),
    };
  }

  removePiste(numPiste: number): void {
    this.pistes.delete(numPiste);
    for (const skier of this.skiers.values()) {
      skier.pisteIds = skier.pisteIds.filter((id) => id !== numPiste);
    }
  }

  // Subscriptions
  addSubscription(input: Partial<Subscription>): Subscription {
    const numSub = this.seq.subscription++;
    const startDate = input.startDate ?? new Date().toISOString().slice(0, 10);
    const typeSub = input.typeSub ?? TypeSubscription.MONTHLY;
    const endDate = input.endDate ?? this.computeEndDate(startDate, typeSub);
    const subscription: Subscription = {
      numSub,
      startDate,
      endDate,
      price: Number(input.price ?? 0),
      typeSub,
    };
    this.subscriptions.set(numSub, subscription);
    return subscription;
  }

  updateSubscription(input: Partial<Subscription>): Subscription {
    if (input.numSub == null) {
      return this.addSubscription(input);
    }
    const existing = this.subscriptions.get(Number(input.numSub));
    const startDate = input.startDate ?? existing?.startDate ?? new Date().toISOString().slice(0, 10);
    const typeSub = input.typeSub ?? existing?.typeSub ?? TypeSubscription.MONTHLY;
    const updated: Subscription = {
      numSub: Number(input.numSub),
      startDate,
      endDate: input.endDate ?? existing?.endDate ?? this.computeEndDate(startDate, typeSub),
      price: Number(input.price ?? existing?.price ?? 0),
      typeSub,
    };
    this.subscriptions.set(updated.numSub, updated);
    return updated;
  }

  retrieveSubscriptionById(numSubscription: number): Subscription | null {
    return this.subscriptions.get(numSubscription) ?? null;
  }

  getSubscriptionByType(typeSub: TypeSubscription): Subscription[] {
    return Array.from(this.subscriptions.values())
      .filter((s) => s.typeSub === typeSub)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }

  retrieveSubscriptionsByDates(startDate: string, endDate: string): Subscription[] {
    return Array.from(this.subscriptions.values()).filter(
      (s) => s.startDate >= startDate && s.startDate <= endDate,
    );
  }

  // Skiers
  retrieveAllSkiers() {
    return Array.from(this.skiers.values()).map((s) => this.serializeSkier(s));
  }

  addSkier(input: {
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    city?: string;
    subscription?: Partial<Subscription> | null;
    registrations?: Partial<Registration>[];
  }) {
    const numSkier = this.seq.skier++;
    let savedSub: Subscription | null = null;
    if (input.subscription) {
      savedSub = this.addSubscription({
        ...input.subscription,
        endDate: this.computeEndDate(
          input.subscription.startDate ?? new Date().toISOString().slice(0, 10),
          input.subscription.typeSub ?? TypeSubscription.MONTHLY,
        ),
      });
    }
    const skier: Skier = {
      numSkier,
      firstName: input.firstName ?? '',
      lastName: input.lastName ?? '',
      dateOfBirth: input.dateOfBirth ?? '2000-01-01',
      city: input.city ?? '',
      subscription: savedSub,
      pisteIds: [],
      registrations: [],
    };
    this.skiers.set(numSkier, skier);
    return this.serializeSkier(skier);
  }

  addSkierAndAssignToCourse(
    input: {
      firstName?: string;
      lastName?: string;
      dateOfBirth?: string;
      city?: string;
      subscription?: Partial<Subscription> | null;
      registrations?: Partial<Registration>[];
    },
    numCourse: number,
  ) {
    const saved = this.addSkier(input);
    const course = this.courses.get(numCourse);
    if (course && Array.isArray(input.registrations)) {
      for (const regInput of input.registrations) {
        const numRegistration = this.seq.registration++;
        const reg: Registration = {
          numRegistration,
          numWeek: Number(regInput.numWeek ?? 1),
          skierId: saved.numSkier,
          courseId: course.numCourse,
        };
        this.registrations.set(numRegistration, reg);
      }
    }
    const skier = this.skiers.get(saved.numSkier)!;
    return this.serializeSkier(skier);
  }

  assignSkierToSubscription(numSkier: number, numSub: number) {
    const skier = this.skiers.get(numSkier);
    const subscription = this.subscriptions.get(numSub) ?? null;
    if (!skier) return null;
    skier.subscription = subscription;
    return this.serializeSkier(skier);
  }

  assignSkierToPiste(numSkier: number, numPiste: number) {
    const skier = this.skiers.get(numSkier);
    const piste = this.pistes.get(numPiste);
    if (!skier) return null;
    if (piste && !skier.pisteIds.includes(piste.numPiste)) {
      skier.pisteIds.push(piste.numPiste);
    }
    return this.serializeSkier(skier);
  }

  retrieveSkiersBySubscriptionType(typeSubscription: TypeSubscription) {
    return Array.from(this.skiers.values())
      .filter((s) => s.subscription?.typeSub === typeSubscription)
      .map((s) => this.serializeSkier(s));
  }

  retrieveSkier(numSkier: number) {
    const skier = this.skiers.get(numSkier);
    return skier ? this.serializeSkier(skier) : null;
  }

  removeSkier(numSkier: number): void {
    const skier = this.skiers.get(numSkier);
    if (skier?.subscription) {
      this.subscriptions.delete(skier.subscription.numSub);
    }
    for (const [regId, reg] of this.registrations.entries()) {
      if (reg.skierId === numSkier) {
        this.registrations.delete(regId);
      }
    }
    this.skiers.delete(numSkier);
  }

  // Registrations
  addRegistrationAndAssignToSkier(input: Partial<Registration>, numSkier: number) {
    const skier = this.skiers.get(numSkier);
    const numRegistration = this.seq.registration++;
    const reg: Registration = {
      numRegistration,
      numWeek: Number(input.numWeek ?? 1),
      skierId: skier?.numSkier,
    };
    this.registrations.set(numRegistration, reg);
    return this.serializeRegistration(reg);
  }

  assignRegistrationToCourse(numRegistration: number, numCourse: number) {
    const reg = this.registrations.get(numRegistration);
    const course = this.courses.get(numCourse);
    if (!reg) return null;
    reg.courseId = course?.numCourse;
    return this.serializeRegistration(reg);
  }

  addRegistrationAndAssignToSkierAndCourse(
    input: Partial<Registration>,
    numSkier: number,
    numCourse: number,
  ) {
    const skier = this.skiers.get(numSkier);
    const course = this.courses.get(numCourse);
    if (!skier || !course) {
      return null;
    }

    const numWeek = Number(input.numWeek ?? 1);
    const duplicate = Array.from(this.registrations.values()).some(
      (r) => r.numWeek === numWeek && r.skierId === skier.numSkier && r.courseId === course.numCourse,
    );
    if (duplicate) {
      return null;
    }

    const countInWeek = Array.from(this.registrations.values()).filter(
      (r) => r.courseId === course.numCourse && r.numWeek === numWeek,
    ).length;

    const age = this.calculateAge(skier.dateOfBirth);

    if (course.typeCourse === TypeCourse.INDIVIDUAL) {
      return this.saveAssignedRegistration(numWeek, skier.numSkier, course.numCourse);
    }

    if (course.typeCourse === TypeCourse.COLLECTIVE_CHILDREN) {
      if (age < 16) {
        if (countInWeek < 6) {
          return this.saveAssignedRegistration(numWeek, skier.numSkier, course.numCourse);
        }
        return null;
      }
      return { numRegistration: null, numWeek };
    }

    // COLLECTIVE_ADULT
    if (age >= 16) {
      if (countInWeek < 6) {
        return this.saveAssignedRegistration(numWeek, skier.numSkier, course.numCourse);
      }
      return null;
    }
    return { numRegistration: null, numWeek };
  }

  private saveAssignedRegistration(numWeek: number, skierId: number, courseId: number) {
    const numRegistration = this.seq.registration++;
    const reg: Registration = {
      numRegistration,
      numWeek,
      skierId,
      courseId,
    };
    this.registrations.set(numRegistration, reg);
    return this.serializeRegistration(reg);
  }

  numWeeksCourseOfInstructorBySupport(numInstructor: number, support: Support): number[] {
    const instructor = this.instructors.get(numInstructor);
    if (!instructor) return [];
    const instructorCourseIds = new Set(instructor.courses.map((c) => c.numCourse));
    return Array.from(this.registrations.values())
      .filter((r) => {
        if (r.courseId == null || !instructorCourseIds.has(r.courseId)) return false;
        const course = this.courses.get(r.courseId);
        return course?.support === support;
      })
      .map((r) => r.numWeek);
  }
}

export const store = new SkiStationStore();
