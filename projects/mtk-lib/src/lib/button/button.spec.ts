import { Component, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkButton } from './button';
import { ButtonSize, ButtonVariant } from './button.types';

@Component({
  imports: [MtkButton],
  template: `<button mtkButton [variant]="variant()" [size]="size()" [disabled]="disabled()">
    Button
  </button>`,
})
class TestButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input<boolean>(false);
}

describe('MtkButton', () => {
  let fixture: ComponentFixture<TestButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MtkButton, TestButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestButtonComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('enables and disables the native button with the disabled input', async () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    let clicks = 0;
    button.addEventListener('click', () => clicks++);

    expect(button.disabled).toBe(false);
    button.click();
    expect(clicks).toBe(1);

    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    expect(button.disabled).toBe(true);
    button.click();
    expect(clicks).toBe(1);

    fixture.componentRef.setInput('disabled', false);
    await fixture.whenStable();
    expect(button.disabled).toBe(false);
    button.click();
    expect(clicks).toBe(2);
  });
});
