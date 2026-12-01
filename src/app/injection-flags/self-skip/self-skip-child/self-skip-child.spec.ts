import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelfSkipChild } from './self-skip-child';

describe('SelfSkipChild', () => {
  let component: SelfSkipChild;
  let fixture: ComponentFixture<SelfSkipChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelfSkipChild],
    }).compileComponents();

    fixture = TestBed.createComponent(SelfSkipChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
