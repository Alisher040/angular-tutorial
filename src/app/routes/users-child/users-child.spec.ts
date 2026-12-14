import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersChild } from './users-child';

describe('UsersChild', () => {
  let component: UsersChild;
  let fixture: ComponentFixture<UsersChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersChild],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
