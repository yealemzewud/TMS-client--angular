import { inject } from "@angular/core";
import {
  patchState,
  signalStore,
  withMethods,
  withState,
} from "@ngrx/signals";
import { removeEntity, setAllEntities, withEntities } from "@ngrx/signals/entities";
import { rxMethod } from "@ngrx/signals/rxjs-interop";
import { EMPTY, catchError, concatMap, pipe, tap } from "rxjs";

import { Course } from "../models/course.model";
import { CourseService } from "../services/course.service";

export const CourseStore = signalStore(
  { providedIn: "root" },
  withState({ isLoading: false, error: null as string | null }),
  withEntities<Course>(),
  withMethods((store, api = inject(CourseService)) => ({
    loadCourses: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        concatMap(() =>
          api.getAll().pipe(
            tap((courses) =>
              patchState(store, setAllEntities(courses), { isLoading: false }),
            ),
            catchError((error: unknown) => {
              patchState(store, {
                isLoading: false,
                error: error instanceof Error ? error.message : "Unable to load courses.",
              });
              return EMPTY;
            }),
          ),
        ),
      ),
    ),
    deleteCourse(id: number) {
      const previousSnapshot = store.entities();

      patchState(store, removeEntity(id));

      api
        .delete(id)
        .pipe(
          catchError((error: unknown) => {
            patchState(store, setAllEntities(previousSnapshot));
            patchState(store, {
              error:
                error instanceof Error
                  ? error.message
                  : "Cannot delete course: active student enrollments exist.",
            });
            return EMPTY;
          }),
        )
        .subscribe();
    },
  })),
);
