import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RessourceDqListComponent } from './ressource-dq-list.component';

describe('RessourceDqListComponent', () => {
  let component: RessourceDqListComponent;
  let fixture: ComponentFixture<RessourceDqListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RessourceDqListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RessourceDqListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
