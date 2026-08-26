import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CourseCardComponent } from './course-card.component';
import { Course } from '../../models/course.model';

describe('CourseCardComponent', () => {
  let component: CourseCardComponent;
  let fixture: ComponentFixture<CourseCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('course', {
      id: 0,
      code: 'TEST-000',
      title: 'Test Course',
      maxCapacity: 10,
      enrollmentCount: 0,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the course and emits it when Enroll is clicked', () => {
    const course: Course = {
      id: 1,
      code: 'CS101',
      title: 'Introduction to Computer Science',
      maxCapacity: 30,
      enrollmentCount: 12,
    };
    const enrollSpy = vi.fn();
    component.enrollClicked.subscribe(enrollSpy);
    fixture.componentRef.setInput('course', course);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(course.title);
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();

    expect(enrollSpy).toHaveBeenCalledWith(course);
  });

  it('disables Enroll when the course is full', () => {
    fixture.componentRef.setInput('course', {
      id: 2,
      code: 'CS201',
      title: 'Data Structures',
      maxCapacity: 30,
      enrollmentCount: 30,
    });
    fixture.detectChanges();

    expect(
      (fixture.nativeElement.querySelector('button') as HTMLButtonElement).disabled,
    ).toBe(true);
  });
});
