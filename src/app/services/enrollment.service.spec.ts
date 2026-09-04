import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { EnrollmentService } from './enrollment.service';

describe('EnrollmentService', () => {
  let service: EnrollmentService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(EnrollmentService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  it('loads enrollments from the configured API endpoint', async () => {
    const enrollmentsPromise = new Promise((resolve, reject) => {
      service.getAll().subscribe({ next: resolve, error: reject });
    });

    const request = httpTesting.expectOne('/api/v2/enrollments');
    request.flush([
      {
        id: 'enrollment-1',
        studentId: 1001,
        studentName: 'Liya Kebede',
        courseId: 1,
        courseName: 'Angular UI Lab',
        status: 'Pending',
        enrolledAt: '2026-08-26T09:00:00Z',
      },
    ]);

    await expect(enrollmentsPromise).resolves.toEqual([
      {
        id: 'enrollment-1',
        studentId: 1001,
        studentName: 'Liya Kebede',
        courseId: 1,
        courseName: 'Angular UI Lab',
        status: 'Pending',
        enrolledAt: '2026-08-26T09:00:00Z',
      },
    ]);
  });

  it('returns an empty array when the API responds with no content', async () => {
    const enrollmentsPromise = new Promise((resolve, reject) => {
      service.getAll().subscribe({ next: resolve, error: reject });
    });

    const request = httpTesting.expectOne('/api/v2/enrollments');
    request.flush(null, { status: 204, statusText: 'No Content' });

    await expect(enrollmentsPromise).resolves.toEqual([]);
  });
});
