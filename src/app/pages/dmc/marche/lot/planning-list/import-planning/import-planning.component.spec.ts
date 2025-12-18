import { ComponentFixture, TestBed } from '@angular/core/testing';
import {ImportPlanningComponent} from "@pages/dmc/marche/lot/planning-list/import-planning/import-planning.component";


describe('ImportPlanningComponent', () => {
    let component: ImportPlanningComponent;
    let fixture: ComponentFixture<ImportPlanningComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImportPlanningComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(ImportPlanningComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
