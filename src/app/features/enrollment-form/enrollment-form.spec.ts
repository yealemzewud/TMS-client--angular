import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrollmentFormComponent } from './enrollment-form';

describe('EnrollmentFormComponent', () => {
  let component: EnrollmentFormComponent;
  let fixture: ComponentFixture<EnrollmentFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnrollmentFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EnrollmentFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('requires a valid student ID and course ID', () => {
    expect(component.form.invalid).toBe(true);

    component.form.controls.studentId.setValue('STU-1234');
    expect(component.form.controls.studentId.valid).toBe(true);
    expect(component.form.controls.courseId.invalid).toBe(true);

    component.form.controls.courseId.setValue('1');
    expect(component.form.valid).toBe(true);
  });

  it('adds and removes backup course controls', () => {
    component.addBackup();
    component.addBackup();
    expect(component.backups.length).toBe(2);

    component.removeBackup(0);
    expect(component.backups.length).toBe(1);
  });

  it('marks invalid forms touched and logs valid payloads', () => {
    const consoleSpy = vi.spyOn(console, 'log');

    component.submit();
    expect(component.form.controls.studentId.touched).toBe(true);
    expect(component.submitted()).toBe(false);

    component.form.setValue({
      studentId: 'STU-1234',
      courseId: '1',
      term: 'Fall 2026',
      notes: 'Please confirm schedule.',
      backupCourses: [],
    });
    component.submit();

    expect(consoleSpy).toHaveBeenCalledWith('Enrollment payload:', {
      studentId: 'STU-1234',
      courseId: '1',
      term: 'Fall 2026',
      notes: 'Please confirm schedule.',
      backupCourses: [],
    });
    expect(component.submitted()).toBe(true);
    consoleSpy.mockRestore();
  });
});
