import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { MtkButton } from '../button/button';
import { ModalSize, ModalVariant } from './modal.types';

@Component({
  selector: 'mtk-modal',
  imports: [MtkButton],
  host: {
    class: 'mtk-modal',
  },
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class MtkModal {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private previouslyFocused: HTMLElement | null = null;

  readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  readonly id = input.required<string>();
  readonly open = input<boolean>(false);
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly size = input<ModalSize>('medium');
  readonly variant = input<ModalVariant>('default');
  readonly cancelLabel = input<string>('Cancel');
  readonly confirmLabel = input<string>('Confirm');
  readonly confirmDisabled = input<boolean>(false);

  readonly confirm = output<void>();
  readonly cancel = output<void>();

  protected readonly titleId = computed(() => `${this.id()}-title`);
  protected readonly descriptionId = computed(() => `${this.id()}-description`);

  constructor() {
    effect(() => {
      const shouldOpen = this.open();
      const dialog = this.dialog()?.nativeElement;

      if (!dialog || !isPlatformBrowser(this.platformId)) {
        return;
      }

      if (shouldOpen && !dialog.open) {
        this.document.body.style.overflow = 'hidden';
        this.previouslyFocused =
          this.document.activeElement instanceof HTMLElement
            ? this.document.activeElement
            : null;
        dialog.showModal();
        queueMicrotask(() => this.focusFirstElement(dialog));
      } else if (!shouldOpen && dialog.open) {
        dialog.close();
        this.restoreBodyScroll();
      }
    });
  }

  handleConfirm(): void {
    if (this.confirmDisabled()) {
      return;
    }

    this.confirm.emit();
    this.closeDialog();
  }

  handleCancel(): void {
    this.cancel.emit();
    this.closeDialog();
  }

  protected handleNativeCancel(event: Event): void {
    event.preventDefault();
    this.handleCancel();
  }

  protected handleBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) {
      this.handleCancel();
    }
  }

  protected handleNativeClose(): void {
    this.restoreBodyScroll();
    this.restoreTriggerFocus();
  }

  private closeDialog(): void {
    const dialog = this.dialog()?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.restoreBodyScroll();
    this.restoreTriggerFocus();
  }

  private restoreBodyScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.style.overflow = '';
    }
  }

  private restoreTriggerFocus(): void {
    const trigger = this.previouslyFocused;
    this.previouslyFocused = null;
    trigger?.focus();
  }

  private focusFirstElement(dialog: HTMLDialogElement): void {
    const target = dialog.querySelector<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    target?.focus();
  }
}
