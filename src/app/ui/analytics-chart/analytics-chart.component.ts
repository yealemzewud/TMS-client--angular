import { Component, computed, input } from "@angular/core";

import { Enrollment } from "../../models/enrollment.model";

@Component({
  selector: "tms-analytics-chart",
  template: `
    <div class="chart-container">
      <h3>Enrollment Analytics</h3>
      <div class="chart-bars" aria-label="Enrollment status totals">
        <div class="bar-group">
          <strong>{{ approvedCount() }}</strong>
          <div class="bar approved" [style.height.px]="approvedHeight()"></div>
          <span>Approved</span>
        </div>
        <div class="bar-group">
          <strong>{{ pendingCount() }}</strong>
          <div class="bar pending" [style.height.px]="pendingHeight()"></div>
          <span>Pending</span>
        </div>
        <div class="bar-group">
          <strong>{{ rejectedCount() }}</strong>
          <div class="bar rejected" [style.height.px]="rejectedHeight()"></div>
          <span>Rejected</span>
        </div>
      </div>
      <p class="chart-summary">Total records: {{ data().length }}</p>
    </div>
  `,
  styles: `
    :host { display: block; }
    .chart-container { padding: 1.5rem; border: 1px solid #d7dee5; background: #f7fafc; }
    .chart-bars { display: flex; align-items: end; justify-content: center; gap: clamp(1.25rem, 8vw, 4rem); min-height: 15rem; padding: 1rem 1rem 0; border-bottom: 1px solid #aebdca; }
    .bar-group { display: flex; flex: 0 1 5rem; flex-direction: column; align-items: center; justify-content: end; gap: 0.45rem; min-height: 14rem; color: #425466; }
    .bar-group strong { color: #19323c; font-size: 1.1rem; }
    .bar-group > span { font-size: 0.8rem; font-weight: 700; }
    .bar { width: 100%; min-height: 1.25rem; border-radius: 0.35rem 0.35rem 0 0; }
    .approved { background: #176b87; }
    .pending { background: #c47b16; }
    .rejected { background: #a4262c; }
    .chart-summary { color: #425466; }
  `,
})
export class AnalyticsChartComponent {
  readonly data = input.required<Enrollment[]>();

  readonly approvedHeight = computed(() => this.heightFor("Approved"));
  readonly pendingHeight = computed(() => this.heightFor("Pending"));
  readonly rejectedHeight = computed(() => this.heightFor("Rejected"));
  readonly approvedCount = computed(() => this.countFor("Approved"));
  readonly pendingCount = computed(() => this.countFor("Pending"));
  readonly rejectedCount = computed(() => this.countFor("Rejected"));

  private countFor(status: Enrollment["status"]): number {
    return this.data().filter((enrollment) => enrollment.status === status).length;
  }

  private heightFor(status: Enrollment["status"]): number {
    return Math.max(20, this.countFor(status) * 3);
  }
}