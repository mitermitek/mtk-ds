import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkDivider } from './divider';

describe('MtkDivider', () => {
  let fixture: ComponentFixture<MtkDivider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MtkDivider],
    }).compileComponents();

    fixture = TestBed.createComponent(MtkDivider);
    await fixture.whenStable();
  });

  it('renders a semantic horizontal separator', () => {
    const separator = fixture.nativeElement.querySelector('hr[role="separator"]');

    expect(separator).not.toBeNull();
  });
});
