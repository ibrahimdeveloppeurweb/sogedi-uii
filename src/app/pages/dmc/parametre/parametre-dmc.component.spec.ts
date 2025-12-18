import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreDmcComponent } from './parametre-dmc.component';

describe('ParametreDmcComponent', () => {
    let component: ParametreDmcComponent;
    let fixture: ComponentFixture<ParametreDmcComponent>;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [ ParametreDmcComponent ]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ParametreDmcComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
