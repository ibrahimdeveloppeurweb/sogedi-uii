import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationnementAddComponent } from './stationnement-add.component';

describe('StationnementAddComponent', () => {
  let component: StationnementAddComponent;
  let fixture: ComponentFixture<StationnementAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationnementAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StationnementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
