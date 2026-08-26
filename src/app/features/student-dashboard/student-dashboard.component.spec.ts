import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { StudentDashboardComponent } from './student-dashboard.component';

describe('StudentDashboardComponent', () => {
  let component: StudentDashboardComponent;
  let fixture: ComponentFixture<StudentDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentDashboardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentDashboardComponent);
    component = fixture.componentInstance;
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

  it('shows the empty state when there are no available courses', () => {
    component.availableCourses.set([]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.empty-state')?.textContent).toContain(
      'No courses are available this term',
    );
    expect(fixture.nativeElement.querySelectorAll('tms-course-card').length).toBe(0);
  });
});
