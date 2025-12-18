import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationnementListComponent } from './stationnement-list.component';

describe('StationnementListComponent', () => {
  let component: StationnementListComponent;
  let fixture: ComponentFixture<StationnementListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationnementListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StationnementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
