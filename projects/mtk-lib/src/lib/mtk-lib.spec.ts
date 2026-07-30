import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MtkLib } from './mtk-lib';

describe('MtkLib', () => {
  let component: MtkLib;
  let fixture: ComponentFixture<MtkLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MtkLib],
    }).compileComponents();

    fixture = TestBed.createComponent(MtkLib);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
