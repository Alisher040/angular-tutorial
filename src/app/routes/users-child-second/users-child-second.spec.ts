import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersChildSecond } from './users-child-second';

describe('UsersChildSecond', () => {
  let component: UsersChildSecond;
  let fixture: ComponentFixture<UsersChildSecond>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersChildSecond],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersChildSecond);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
