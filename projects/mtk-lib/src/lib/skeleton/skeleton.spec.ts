import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkSkeleton } from './skeleton';

describe('MtkSkeleton', () => {
  let fixture: ComponentFixture<MtkSkeleton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MtkSkeleton],
    }).compileComponents();

    fixture = TestBed.createComponent(MtkSkeleton);
    fixture.componentRef.setInput('label', 'Loading account details');
    await fixture.whenStable();
  });

  it('exposes an accessible loading status', () => {
    const status = fixture.nativeElement.querySelector('[role="status"]');

    expect(status).not.toBeNull();
    expect(status.getAttribute('aria-label')).toBe('Loading account details');
  });
});
