import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewProvidersChild } from './view-providers-child';

describe('ViewProvidersChild', () => {
  let component: ViewProvidersChild;
  let fixture: ComponentFixture<ViewProvidersChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewProvidersChild],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewProvidersChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
