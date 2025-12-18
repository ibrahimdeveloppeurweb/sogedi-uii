import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DmcdashboardComponent } from './dmcdashboard.component';

describe('DmcdashboardComponent', () => {
  let component: DmcdashboardComponent;
  let fixture: ComponentFixture<DmcdashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DmcdashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DmcdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
