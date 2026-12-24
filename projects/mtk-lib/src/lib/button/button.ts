import { Directive, ElementRef, computed, inject, input } from '@angular/core';
import { ButtonSize, ButtonVariant } from './button.types';

@Directive({
  selector: '[mtkButton]',
  host: {
    class: 'mtk-button',
    '[class.mtk-button--primary]': 'isPrimary()',
    '[class.mtk-button--secondary]': 'isSecondary()',
    '[class.mtk-button--outline]': 'isOutline()',
    '[class.mtk-button--text]': 'isText()',
    '[class.mtk-button--small]': 'isSmall()',
    '[class.mtk-button--medium]': 'isMedium()',
    '[class.mtk-button--large]': 'isLarge()',
    '[class.mtk-button--disabled]': 'isDisabled()',
    '[attr.aria-disabled]': 'isDisabled()',
    '[attr.disabled]': 'isDisabled() ? "" : null',
    '[attr.tabindex]': 'isDisabled() ? -1 : 0',
    '(keydown)': 'onKeyDown($event)',
  },
})
export class MtkButton {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input<boolean>(false);

  protected readonly isPrimary = computed(() => this.variant() === 'primary');
  protected readonly isSecondary = computed(() => this.variant() === 'secondary');
  protected readonly isOutline = computed(() => this.variant() === 'outline');
  protected readonly isText = computed(() => this.variant() === 'text');

  protected readonly isSmall = computed(() => this.size() === 'sm');
  protected readonly isMedium = computed(() => this.size() === 'md');
  protected readonly isLarge = computed(() => this.size() === 'lg');

  protected readonly isDisabled = computed(() => this.disabled());

  onKeyDown(event: KeyboardEvent) {
    if (this.isDisabled()) {
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      this.elementRef.nativeElement.click?.();
    }
  }
}
