import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkSpinner } from './spinner';

describe('Spinner', () => {
  let component: MtkSpinner;
  let fixture: ComponentFixture<MtkSpinner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MtkSpinner],
    }).compileComponents();

    fixture = TestBed.createComponent(MtkSpinner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
