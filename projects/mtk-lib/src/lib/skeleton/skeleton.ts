import { Component, input } from '@angular/core';

@Component({
  selector: 'mtk-skeleton',
  imports: [],
  templateUrl: './skeleton.html',
  styleUrl: './skeleton.css',
})
export class MtkSkeleton {
  readonly label = input.required<string>();
}
