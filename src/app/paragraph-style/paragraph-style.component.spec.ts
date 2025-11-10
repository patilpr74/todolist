import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParagraphStyleComponent } from './paragraph-style.component';

describe('ParagraphStyleComponent', () => {
  let component: ParagraphStyleComponent;
  let fixture: ComponentFixture<ParagraphStyleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParagraphStyleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParagraphStyleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
