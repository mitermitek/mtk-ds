import { Component, computed, input, output } from '@angular/core';
import { BannerVariant } from './banner.types';

@Component({
  selector: 'mtk-banner',
  imports: [],
  host: {
    class: 'mtk-banner',
    '[class.mtk-banner--info]': 'isInfo()',
    '[class.mtk-banner--success]': 'isSuccess()',
    '[class.mtk-banner--warning]': 'isWarning()',
    '[class.mtk-banner--error]': 'isError()',
  },
  templateUrl: './banner.html',
  styleUrls: ['./banner.css'],
})
export class MtkBanner {
  readonly message = input.required<string>();
  readonly variant = input<BannerVariant>('info');
  readonly dismissible = input<boolean>(false);

  readonly dismiss = output<void>();

  readonly isInfo = computed(() => this.variant() === 'info');
  readonly isSuccess = computed(() => this.variant() === 'success');
  readonly isWarning = computed(() => this.variant() === 'warning');
  readonly isError = computed(() => this.variant() === 'error');

  handleDismiss(): void {
    this.dismiss.emit();
  }
}
