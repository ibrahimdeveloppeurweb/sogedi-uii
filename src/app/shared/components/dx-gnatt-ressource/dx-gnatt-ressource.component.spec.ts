import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DxGnattRessourceComponent } from './dx-gnatt-ressource.component';

describe('DxGnattRessourceComponent', () => {
  let component: DxGnattRessourceComponent;
  let fixture: ComponentFixture<DxGnattRessourceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DxGnattRessourceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DxGnattRessourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
