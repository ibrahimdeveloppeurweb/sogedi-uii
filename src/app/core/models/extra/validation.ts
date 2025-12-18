import { OptionValidation } from "./option-validation";

export interface Validation {
    uuid?: any;
    id?: any;
    validate?: string;
    optionValidations?: OptionValidation[];
    validation?: string;
    validateAt?: string;
}
