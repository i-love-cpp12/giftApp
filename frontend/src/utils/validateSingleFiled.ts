type ValidatorFunctionType<DataFormType> = (data: DataFormType) => object;
type ValidateSingleFieldFunctionType<DataFormType> = (key: keyof DataFormType, value: string) => void;
type SetErrorListFunctionType<DataFormType> = (value: React.SetStateAction<Partial<Record<keyof DataFormType, string>>>) => void;

export default function createValidateSingleFieldFunction<DataFormType>(
    defaultData: DataFormType,
    validator: ValidatorFunctionType<DataFormType>,
    setErrorList: SetErrorListFunctionType<DataFormType>
): ValidateSingleFieldFunctionType<DataFormType>
{
    return (key: keyof DataFormType, value: string) => {
        defaultData[key] = value as any;

        const errorListUpdated: Partial<Record<keyof DataFormType, string>> = validator(defaultData);
        const fieldError = errorListUpdated[key];
    
    
        setErrorList(prev => {
            const updated = {...prev};
    
            if(!fieldError)
                delete updated[key];
            else
                updated[key] = fieldError;
            return updated;
        });
    }
};