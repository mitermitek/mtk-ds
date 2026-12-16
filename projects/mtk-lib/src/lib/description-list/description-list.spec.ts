import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkDescriptionList } from './description-list';
import { DescriptionListItem } from './description-list.types';

@Component({
  imports: [MtkDescriptionList],
  template: `<mtk-description-list [items]="items" />`,
})
class TestHost {
  readonly items: readonly DescriptionListItem[] = [
    { term: 'Owner', value: 'Finance' },
    { term: 'Updated', value: 'Today' },
  ];
}

describe('MtkDescriptionList', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('renders terms and values in a semantic description list', () => {
    const list = fixture.nativeElement.querySelector('dl');

    expect(list).not.toBeNull();
    expect(Array.from(list.querySelectorAll('dt'), (term: HTMLElement) => term.textContent?.trim()))
      .toEqual(['Owner', 'Updated']);
    expect(Array.from(list.querySelectorAll('dd'), (value: HTMLElement) => value.textContent?.trim()))
      .toEqual(['Finance', 'Today']);
  });
});
