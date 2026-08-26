import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { StudentDashboardComponent } from './student-dashboard.component';

describe('StudentDashboardComponent', () => {
  let component: StudentDashboardComponent;
  let fixture: ComponentFixture<StudentDashboardComponent>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentDashboardComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentDashboardComponent);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    httpTesting
      .expectOne(
        (request) =>
          request.url === 'http://localhost:5058/api/courses' &&
          request.params.get('page') === '1',
      )
      .flush({
        items: [
          {
            id: 1,
            title: 'Advanced Java Services',
            code: 'CSE-101',
            maxCapacity: 30,
            enrollmentCount: 10,
          },
          {
            id: 2,
            title: 'Angular UI Lab',
            code: 'CSE-210',
            maxCapacity: 25,
            enrollmentCount: 25,
          },
          {
            id: 3,
            title: 'Database Design',
            code: 'CSE-305',
            maxCapacity: 20,
            enrollmentCount: 18,
          },
          {
            id: 4,
            title: 'API Security Workshop',
            code: 'CSE-420',
            maxCapacity: 40,
            enrollmentCount: 15,
          },
        ],
      });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders four catalog cards and disables enrollment for a full course', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tms-course-card').length).toBe(4);
    expect(
      (fixture.nativeElement.querySelectorAll('tms-course-card button')[1] as HTMLButtonElement)
        .disabled,
    ).toBe(true);
  });

  it('shows the selected course after enrollment', () => {
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('tms-course-card button') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.selection-hint')?.textContent).toContain(
      'Advanced Java Services',
    );
  });

});
