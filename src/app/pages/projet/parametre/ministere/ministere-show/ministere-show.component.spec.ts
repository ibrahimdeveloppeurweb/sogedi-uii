import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinistereShowComponent } from './ministere-show.component';

describe('MinistereShowComponent', () => {
  let component: MinistereShowComponent;
  let fixture: ComponentFixture<MinistereShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MinistereShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MinistereShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
