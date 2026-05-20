export type FieldType =
  | "text"
  | "phone"
  | "select"
  | "textarea"
  | "radio"
  | "checkbox"
  | "multi_select";

export interface FormFieldConfig {
  id: string;
  type: FieldType;
  label: string;
  required?: boolean;
  options?: string[];
}

export interface FormTemplate {
  id: string;
  title: string;
  fields: FormFieldConfig[];
  targetCategoryId: string;
  createdAt: string;
}
