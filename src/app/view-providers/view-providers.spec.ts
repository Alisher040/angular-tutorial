import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewProviders } from './view-providers';

describe('ViewProviders', () => {
  let component: ViewProviders;
  let fixture: ComponentFixture<ViewProviders>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewProviders);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
