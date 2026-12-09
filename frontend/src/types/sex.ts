export type Sex = "men" | "women";

export function isValidSex(sex: string): sex is Sex
{
    return sex === "men" || sex === "women";
}

export function sexToHumanString(sex: Sex): string
{
    return sex === "men" ? "Mężczyzna" : "Kobieta";
}