import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OptionalChild } from './optional-child';

describe('OptionalChild', () => {
  let component: OptionalChild;
  let fixture: ComponentFixture<OptionalChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptionalChild],
    }).compileComponents();

    fixture = TestBed.createComponent(OptionalChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
