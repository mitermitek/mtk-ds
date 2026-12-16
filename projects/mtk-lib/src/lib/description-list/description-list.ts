import { Component, input } from '@angular/core';
import type { DescriptionListItem } from './description-list.types';

@Component({
  selector: 'mtk-description-list',
  imports: [],
  templateUrl: './description-list.html',
  styleUrl: './description-list.css',
})
export class MtkDescriptionList {
  readonly items = input.required<readonly DescriptionListItem[]>();
}
