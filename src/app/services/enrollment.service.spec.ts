import { provideHttpClient } from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";

import { Enrollment } from "../models/enrollment.model";
import { EnrollmentService } from "./enrollment.service";

describe("EnrollmentService", () => {
  let service: EnrollmentService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EnrollmentService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it("loads all enrollments", () => {
    const enrollments: Enrollment[] = [
      {
        id: "enrollment-1",
        studentId: 1001,
        studentName: "Liya Kebede",
        courseId: 7,
        courseName: "Angular UI Lab",
        status: "Pending",
        enrolledAt: "2026-08-26T09:00:00Z",
      },
    ];

    service.getAll().subscribe((result) => {
      expect(result).toEqual(enrollments);
    });

    const request = httpTesting.expectOne("/api/v1/enrollments");
    expect(request.request.method).toBe("GET");
    request.flush(enrollments);
  });

  it("approves an enrollment by ID", () => {
    service.approve("enrollment-1").subscribe();

    const request = httpTesting.expectOne("/api/v1/enrollments/enrollment-1/approve");
    expect(request.request.method).toBe("POST");
    expect(request.request.body).toEqual({});
    request.flush(null);
  });
});
