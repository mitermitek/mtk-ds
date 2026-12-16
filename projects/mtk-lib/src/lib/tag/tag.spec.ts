import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkTag } from './tag';

@Component({
  imports: [MtkTag],
  template: `<mtk-tag label="Invoice" />`,
})
class TestHost {}

describe('MtkTag', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('presents the category label without an interactive control', () => {
    const tag = fixture.nativeElement.querySelector('mtk-tag');

    expect(tag.textContent.trim()).toBe('Invoice');
    expect(tag.querySelector('button, a, input')).toBeNull();
  });
});
