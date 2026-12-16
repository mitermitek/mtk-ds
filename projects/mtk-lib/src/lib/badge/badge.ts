import { Component, computed, input } from '@angular/core';
import { BadgeVariant } from './badge.types';

@Component({
  selector: 'mtk-badge',
  imports: [],
  host: {
    class: 'mtk-badge',
    '[class.mtk-badge--neutral]': 'isNeutral()',
    '[class.mtk-badge--info]': 'isInfo()',
    '[class.mtk-badge--success]': 'isSuccess()',
    '[class.mtk-badge--warning]': 'isWarning()',
    '[class.mtk-badge--error]': 'isError()',
  },
  templateUrl: './badge.html',
  styleUrl: './badge.css',
})
export class MtkBadge {
  readonly label = input.required<string>();
  readonly variant = input<BadgeVariant>('neutral');

  protected readonly isNeutral = computed(() => this.variant() === 'neutral');
  protected readonly isInfo = computed(() => this.variant() === 'info');
  protected readonly isSuccess = computed(() => this.variant() === 'success');
  protected readonly isWarning = computed(() => this.variant() === 'warning');
  protected readonly isError = computed(() => this.variant() === 'error');
}
