import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkEmptyState } from './empty-state';

@Component({
  imports: [MtkEmptyState],
  template: `<mtk-empty-state title="No reports" description="Reports will appear here." />`,
})
class TestHost {}

describe('MtkEmptyState', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('presents the empty-state title and optional description', () => {
    const heading = fixture.nativeElement.querySelector('h2');
    const description = fixture.nativeElement.querySelector('p');

    expect(heading.textContent.trim()).toBe('No reports');
    expect(description.textContent.trim()).toBe('Reports will appear here.');
  });
});
