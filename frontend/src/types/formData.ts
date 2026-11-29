export type FormError = string;
export type FormErrorList<T> = Partial<Record<keyof T, FormError>>;
export type FormValidator<T> = (data: T) => FormErrorList<T>;
