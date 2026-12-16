import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkList } from './list';

@Component({
  imports: [MtkList],
  template: `<mtk-list [items]="items" />`,
})
class TestHost {
  readonly items = ['First report', 'Second report'];
}

describe('MtkList', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('renders each received item as a list item', () => {
    const list = fixture.nativeElement.querySelector('ul');

    expect(list).not.toBeNull();
    expect(Array.from(list.querySelectorAll('li'), (item: HTMLLIElement) => item.textContent?.trim()))
      .toEqual(['First report', 'Second report']);
  });
});
