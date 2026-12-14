import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsExample } from './rxjs-example';

describe('RxjsExample', () => {
  let component: RxjsExample;
  let fixture: ComponentFixture<RxjsExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsExample],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsExample);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
