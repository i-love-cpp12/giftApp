export type FormError = string;
export type FormErrorList = Record<string, FormError>;
export type FormValidator<T> = (data: T) => FormErrorList;
