import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkBanner } from './banner';

describe('Banner', () => {
  let component: MtkBanner;
  let fixture: ComponentFixture<MtkBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MtkBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(MtkBanner);
    fixture.componentRef.setInput('message', 'Test message');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
