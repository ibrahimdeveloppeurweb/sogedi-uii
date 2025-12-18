import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttachementAddComponent } from './attachement-add.component';

describe('AttachementAddComponent', () => {
  let component: AttachementAddComponent;
  let fixture: ComponentFixture<AttachementAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttachementAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AttachementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
