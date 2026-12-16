import { Component, input } from '@angular/core';

@Component({
  selector: 'mtk-tag',
  imports: [],
  templateUrl: './tag.html',
  styleUrl: './tag.css',
})
export class MtkTag {
  readonly label = input.required<string>();
}
