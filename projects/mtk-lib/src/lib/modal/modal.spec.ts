import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkModal } from './modal';

describe('Modal', () => {
  let fixture: ComponentFixture<MtkModal>;

  beforeEach(async () => {
    if (!HTMLDialogElement.prototype.showModal) {
      HTMLDialogElement.prototype.showModal = function () {
        this.setAttribute('open', '');
      };
    }
    if (!HTMLDialogElement.prototype.close) {
      HTMLDialogElement.prototype.close = function () {
        this.removeAttribute('open');
      };
    }

    await TestBed.configureTestingModule({
      imports: [MtkModal],
    }).compileComponents();

    fixture = TestBed.createComponent(MtkModal);
    fixture.componentRef.setInput('id', 'test-modal');
    fixture.componentRef.setInput('title', 'Test modal');
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('links the title and description to the supplied id, including after it changes', async () => {
    fixture.componentRef.setInput('description', 'Test description');
    await fixture.whenStable();

    const dialog: HTMLDialogElement = fixture.nativeElement.querySelector('dialog');
    const title: HTMLElement = dialog.querySelector('h2')!;
    const description: HTMLElement = dialog.querySelector('.mtk-modal__description')!;

    expect(dialog.getAttribute('aria-labelledby')).toBe('test-modal-title');
    expect(title.id).toBe('test-modal-title');
    expect(dialog.getAttribute('aria-describedby')).toBe('test-modal-description');
    expect(description.id).toBe('test-modal-description');

    fixture.componentRef.setInput('id', 'other-modal');
    await fixture.whenStable();

    expect(dialog.getAttribute('aria-labelledby')).toBe('other-modal-title');
    expect(title.id).toBe('other-modal-title');
    expect(dialog.getAttribute('aria-describedby')).toBe('other-modal-description');
    expect(description.id).toBe('other-modal-description');

    fixture.componentRef.setInput('description', undefined);
    await fixture.whenStable();
    expect(dialog.hasAttribute('aria-describedby')).toBe(false);
  });

  it('should open with the open input', async () => {
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();

    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    expect(dialog.open).toBe(true);
  });

  it('should emit cancel and close', async () => {
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();
    let cancelled = false;
    fixture.componentInstance.cancel.subscribe(() => {
      cancelled = true;
    });

    const cancelButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.mtk-modal__footer button');
    cancelButton.click();

    expect(cancelled).toBe(true);
    expect(fixture.nativeElement.querySelector('dialog').open).toBe(false);
  });

  it('should not confirm when disabled', async () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('confirmDisabled', true);
    await fixture.whenStable();
    let confirmed = false;
    fixture.componentInstance.confirm.subscribe(() => {
      confirmed = true;
    });

    const confirmButton = fixture.nativeElement.querySelector(
      '.mtk-modal__footer button:last-child',
    ) as HTMLButtonElement;
    fixture.detectChanges();
    confirmButton.click();
    fixture.detectChanges();

    expect(confirmed).toBe(false);
  });
});
