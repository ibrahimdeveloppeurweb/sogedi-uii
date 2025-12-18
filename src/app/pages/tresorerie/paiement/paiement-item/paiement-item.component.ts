import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output
} from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  Validators
} from "@angular/forms";
import { Subscription } from "rxjs";

export interface PaiementItem {
  montant: number;
  date: string;
  mode: string;
  numero: string;
  piece: File;
}

@Component({
  selector: "app-paiement-item",
  templateUrl: "./paiement-item.component.html",
  styleUrls: ["./paiement-item.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: PaiementItemComponent
    },
    {
      provide: NG_VALIDATORS,
      multi: true,
      useExisting: PaiementItemComponent
    }
  ]
})
export class PaiementItemComponent implements OnInit, OnDestroy {
  @Output() delete: EventEmitter<void> = new EventEmitter();

  @Input() index!: number;

  paymentForm = this._fb.group({
    montant: [null, [Validators.required]],
    date: [null, [Validators.required]],
    mode: [null, [Validators.required]],
    numero: [null, [Validators.required]],
    piece: [null, [Validators.required]]
  });

  onTouched: Function = () => {};

  onChangeSubs: Subscription[] = [];

  constructor(private _fb: FormBuilder) {}

  ngOnInit() {}

  ngOnDestroy() {
    for (let sub of this.onChangeSubs) {
      sub.unsubscribe();
    }
  }

  getControl(controlName: string): AbstractControl {
    return this.paymentForm.controls[controlName];
  }

  onDelete() {
    this.delete.emit();
  }

  registerOnChange(onChange: any) {
    const sub = this.paymentForm.valueChanges.subscribe(onChange);
    this.onChangeSubs.push(sub);
  }

  registerOnTouched(onTouched: Function) {
    this.onTouched = onTouched;
  }

  setDisabledState(disabled: boolean) {
    if (disabled) {
      this.paymentForm.disable();
    } else {
      this.paymentForm.enable();
    }
  }

  writeValue(value: any) {
    if (value) {
      this.paymentForm.setValue(value, { emitEvent: false });
    }
  }

  validate(control: AbstractControl) {
    if (this.paymentForm.valid) {
      return null;
    }

    let errors: any = {};

    errors = this.addControlErrors(errors, "montant");
    errors = this.addControlErrors(errors, "date");
    errors = this.addControlErrors(errors, "mode");
    errors = this.addControlErrors(errors, "numero");
    errors = this.addControlErrors(errors, "piece");

    return errors;
  }

  addControlErrors(allErrors: any, controlName: string) {
    const errors = { ...allErrors };

    const controlErrors = this.paymentForm.controls[controlName].errors;

    if (controlErrors) {
      errors[controlName] = controlErrors;
    }

    return errors;
  }
}
