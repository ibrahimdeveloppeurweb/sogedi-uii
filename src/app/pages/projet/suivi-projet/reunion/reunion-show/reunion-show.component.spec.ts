import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReunionShowComponent } from './reunion-show.component';

describe('ReunionShowComponent', () => {
  let component: ReunionShowComponent;
  let fixture: ComponentFixture<ReunionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReunionShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReunionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
