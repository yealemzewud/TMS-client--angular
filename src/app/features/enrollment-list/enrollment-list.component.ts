import { DatePipe } from "@angular/common";
import { Component, effect, inject, viewChild } from "@angular/core";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatSort, MatSortModule } from "@angular/material/sort";
import { MatTableDataSource, MatTableModule } from "@angular/material/table";

import { EnrollmentStore } from "../../store/enrollment.store";
import { Enrollment } from "../../models/enrollment.model";

@Component({
  selector: "tms-enrollment-list",
  standalone: true,
  imports: [DatePipe, MatTableModule, MatPaginatorModule, MatSortModule],
  templateUrl: "./enrollment-list.component.html",
  styleUrl: "./enrollment-list.component.scss",
})
export class EnrollmentListComponent {
  readonly store = inject(EnrollmentStore);
  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);
  readonly displayedColumns = ["student", "course", "status", "enrolledAt", "actions"];
  readonly dataSource = new MatTableDataSource<Enrollment>();

  constructor() {
    effect(() => {
      this.dataSource.data = this.store.entities();
    });
    effect(() => {
      this.dataSource.paginator = this.paginator();
      this.dataSource.sort = this.sort();
    });
    this.store.loadEnrollments();
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

  onApprove(id: string): void {
    this.store.approveEnrollment(id);
  }
}
