import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Optional } from './optional';

describe('Optional', () => {
  let component: Optional;
  let fixture: ComponentFixture<Optional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Optional],
    }).compileComponents();

    fixture = TestBed.createComponent(Optional);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
