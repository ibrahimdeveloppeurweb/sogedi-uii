import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElaborationAddComponent } from './elaboration-add.component';

describe('ElaborationAddComponent', () => {
  let component: ElaborationAddComponent;
  let fixture: ComponentFixture<ElaborationAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElaborationAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ElaborationAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
