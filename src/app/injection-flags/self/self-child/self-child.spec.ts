import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelfChild } from './self-child';

describe('SelfChild', () => {
  let component: SelfChild;
  let fixture: ComponentFixture<SelfChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelfChild],
    }).compileComponents();

    fixture = TestBed.createComponent(SelfChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
