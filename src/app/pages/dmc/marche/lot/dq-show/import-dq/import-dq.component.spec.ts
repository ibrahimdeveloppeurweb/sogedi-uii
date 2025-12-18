import { ComponentFixture, TestBed } from '@angular/core/testing';
import {ImportDqComponent} from "@pages/dmc/marche/lot/dq-show/import-dq/import-dq.component";


describe('ImportDqComponent', () => {
    let component: ImportDqComponent;
    let fixture: ComponentFixture<ImportDqComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImportDqComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(ImportDqComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
