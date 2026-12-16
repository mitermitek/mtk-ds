import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkAvatar } from './avatar';

describe('MtkAvatar', () => {
  let fixture: ComponentFixture<MtkAvatar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MtkAvatar],
    }).compileComponents();

    fixture = TestBed.createComponent(MtkAvatar);
    fixture.componentRef.setInput('name', 'Ada Lovelace');
    await fixture.whenStable();
  });

  it('presents initials with an accessible name when no image is provided', () => {
    const fallback = fixture.nativeElement.querySelector('[role="img"]');

    expect(fallback.textContent.trim()).toBe('AL');
    expect(fallback.getAttribute('aria-label')).toBe('Ada Lovelace');
  });

  it('provides alternative text when an image is provided', () => {
    fixture.componentRef.setInput('src', '/assets/ada.jpg');
    fixture.detectChanges();

    const image = fixture.nativeElement.querySelector('img');

    expect(image.getAttribute('src')).toBe('/assets/ada.jpg');
    expect(image.getAttribute('alt')).toBe('Ada Lovelace');
  });
});
