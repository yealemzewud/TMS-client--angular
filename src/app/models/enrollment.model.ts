export type EnrollmentStatus = "Pending" | "Approved" | "Rejected";

export interface Enrollment {
  id: string;
  studentId: number;
  studentName: string;
  courseId: number;
  courseName: string;
  status: EnrollmentStatus;
  enrolledAt: string;
}
