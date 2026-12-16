import { Component, input } from '@angular/core';

@Component({
  selector: 'mtk-empty-state',
  imports: [],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class MtkEmptyState {
  readonly title = input.required<string>();
  readonly description = input<string>();
}
