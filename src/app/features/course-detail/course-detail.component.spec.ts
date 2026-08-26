import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CourseDetailComponent } from './course-detail.component';

describe('CourseDetailComponent', () => {
  let component: CourseDetailComponent;
  let fixture: ComponentFixture<CourseDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseDetailComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseDetailComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', '1');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('displays the route id and links back to the dashboard', () => {
    fixture.componentRef.setInput('id', '42');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Course ID: 42');
    expect(
      (fixture.nativeElement.querySelector('a') as HTMLAnchorElement).getAttribute('href'),
    ).toBe('/dashboard');
  });
});
