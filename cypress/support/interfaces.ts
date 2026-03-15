export interface FormField {
  selector: string;
  value: string;
  clearBeforeType?: boolean;
}

export interface Product {
  id: number;
  name: string;
  price: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
