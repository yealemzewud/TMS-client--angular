import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs/operators";
import { environment } from "../../environments/environment";
import { Course, CourseDetail, PagedResponse } from "../models/course.model";

type ApiCourse = Omit<Course, "maxCapacity"> & {
  capacity?: number;
  maxCapacity?: number;
};

type CourseListResponse = PagedResponse<ApiCourse> | { data: ApiCourse[] };

@Injectable({ providedIn: "root" })
export class CourseService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/courses`;

  getAll(page = 1, pageSize = 50) {
    return this.http
      .get<CourseListResponse>(this.baseUrl, {
        params: { page: page.toString(), pageSize: pageSize.toString() },
      })
      .pipe(
        map((response) => {
          const rows = "data" in response ? response.data : response.items;
          return rows.map((course) => this.normalizeCourse(course));
        }),
      );
  }

  getById(id: string) {
    return this.http
      .get<ApiCourse & Pick<CourseDetail, "links">>(`${this.baseUrl}/${id}`)
      .pipe(map((course) => ({ ...this.normalizeCourse(course), links: course.links })));
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { withCredentials: true });
  }

  private normalizeCourse(course: ApiCourse): Course {
    const { capacity, maxCapacity, ...rest } = course;
    return {
      ...rest,
      maxCapacity: maxCapacity ?? capacity ?? 0,
    };
  }
}