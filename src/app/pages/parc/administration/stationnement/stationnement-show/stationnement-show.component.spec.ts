import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationnementShowComponent } from './stationnement-show.component';

describe('StationnementShowComponent', () => {
  let component: StationnementShowComponent;
  let fixture: ComponentFixture<StationnementShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationnementShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StationnementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
