import { Component, computed, input } from '@angular/core';
import { SpinnerSize } from './spinner.types';

@Component({
  selector: 'mtk-spinner',
  imports: [],
  host: {
    class: 'mtk-spinner',
    '[class.mtk-spinner--small]': 'isSmall()',
    '[class.mtk-spinner--medium]': 'isMedium()',
    '[class.mtk-spinner--large]': 'isLarge()',
  },
  templateUrl: './spinner.html',
  styleUrls: ['./spinner.css'],
})
export class MtkSpinner {
  readonly size = input<SpinnerSize>('md');
  readonly label = input<string>();

  readonly isSmall = computed(() => this.size() === 'sm');
  readonly isMedium = computed(() => this.size() === 'md');
  readonly isLarge = computed(() => this.size() === 'lg');
}
