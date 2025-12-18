import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartielleListComponent } from './partielle-list.component';

describe('PartielleListComponent', () => {
  let component: PartielleListComponent;
  let fixture: ComponentFixture<PartielleListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PartielleListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PartielleListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
