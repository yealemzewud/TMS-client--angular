import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs/operators";
import { Course, CourseDetail, PagedResponse } from "../models/course.model";

type ApiCourse = Omit<Course, "maxCapacity"> & {
  capacity?: number;
  maxCapacity?: number;
};

@Injectable({ providedIn: "root" })
export class CourseService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:5058/api/courses";

  getAll(page = 1, pageSize = 50) {
    return this.http
      .get<PagedResponse<ApiCourse>>(this.baseUrl, {
        params: { page: page.toString(), pageSize: pageSize.toString() },
      })
      .pipe(map((p) => p.items.map((course) => this.normalizeCourse(course))));
  }

  getById(id: string) {
    return this.http
      .get<ApiCourse & Pick<CourseDetail, "links">>(`${this.baseUrl}/${id}`)
      .pipe(map((course) => ({ ...this.normalizeCourse(course), links: course.links })));
  }

  private normalizeCourse(course: ApiCourse): Course {
    const { capacity, maxCapacity, ...rest } = course;
    return {
      ...rest,
      maxCapacity: maxCapacity ?? capacity ?? 0,
    };
  }
}