import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkBadge } from './badge';

@Component({
  imports: [MtkBadge],
  template: `<mtk-badge label="Ready" variant="success" />`,
})
class TestHost {}

describe('MtkBadge', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('presents the status label with its selected variant', () => {
    const badge = fixture.nativeElement.querySelector('mtk-badge');

    expect(badge.textContent.trim()).toBe('Ready');
    expect(badge.classList.contains('mtk-badge--success')).toBe(true);
  });
});
