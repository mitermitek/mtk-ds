import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkCard } from './card';

@Component({
  imports: [MtkCard],
  template: `<mtk-card><h2>Account summary</h2><p>Read-only details</p></mtk-card>`,
})
class TestHost {}

describe('MtkCard', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('presents projected content in an article', () => {
    const article = fixture.nativeElement.querySelector('article');

    expect(article).not.toBeNull();
    expect(article.textContent).toContain('Account summary');
    expect(article.textContent).toContain('Read-only details');
  });
});
