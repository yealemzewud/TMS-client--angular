import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { CourseService } from './course.service';

describe('CourseService', () => {
  let service: CourseService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CourseService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('maps the paged catalogue envelope and normalizes capacity', async () => {
    const coursesPromise = new Promise<readonly unknown[]>((resolve, reject) => {
      service.getAll(2, 10).subscribe({ next: resolve, error: reject });
    });

    const request = httpTesting.expectOne(
      (request) =>
        request.url === 'http://localhost:5058/api/courses' &&
        request.params.get('page') === '2' &&
        request.params.get('pageSize') === '10',
    );
    request.flush({
      items: [
        {
          id: 7,
          code: 'CSE-700',
          title: 'API Integration',
          capacity: 30,
          enrollmentCount: 4,
        },
      ],
    });

    await expect(coursesPromise).resolves.toEqual([
      {
        id: 7,
        code: 'CSE-700',
        title: 'API Integration',
        maxCapacity: 30,
        enrollmentCount: 4,
      },
    ]);
  });

  it('loads course details by ID and preserves links', async () => {
    const detailPromise = new Promise<unknown>((resolve, reject) => {
      service.getById('7').subscribe({ next: resolve, error: reject });
    });

    const request = httpTesting.expectOne('http://localhost:5058/api/courses/7');
    request.flush({
      id: 7,
      code: 'CSE-700',
      title: 'API Integration',
      maxCapacity: 30,
      enrollmentCount: 4,
      links: [{ href: '/api/courses/7', rel: 'self', method: 'GET' }],
    });

    await expect(detailPromise).resolves.toEqual({
      id: 7,
      code: 'CSE-700',
      title: 'API Integration',
      maxCapacity: 30,
      enrollmentCount: 4,
      links: [{ href: '/api/courses/7', rel: 'self', method: 'GET' }],
    });
  });
});
