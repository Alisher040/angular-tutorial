import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelfSkip } from './self-skip';

describe('SelfSkip', () => {
  let component: SelfSkip;
  let fixture: ComponentFixture<SelfSkip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelfSkip],
    }).compileComponents();

    fixture = TestBed.createComponent(SelfSkip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
