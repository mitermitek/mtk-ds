import { Component, input } from '@angular/core';

@Component({
  selector: 'mtk-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class MtkList {
  readonly items = input.required<readonly string[]>();
}
