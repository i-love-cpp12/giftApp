export const occasions = {
    birthday: "Urodziny",
    name_day: "Imieniny",
    valentines_day: "Walentynki",
    christmas: "Boże Narodzenie",
    easter: "Wielkanoc",
    mothers_day: "Dzień Matki",
    fathers_day: "Dzień Ojca",
    grandmothers_day: "Dzień Babci",
    grandfathers_day: "Dzień Dziadka",
    childrens_day: "Dzień Dziecka",
    anniversary: "Rocznica",
    wedding: "Ślub",
    birth_of_child: "Narodziny dziecka",
    promotion_or_success: "Awans lub sukces",
    thank_you: "Podziękowanie",
    apology: "Przeprosiny",
    just_because: "Bez okazji",
    other: "Inna okazja",
} as const;

export type Occasion = keyof (typeof occasions);
export type OccasionValue = typeof occasions[Occasion];

export function occasionToHumanString(occasion: Occasion): OccasionValue
{
    return occasions[occasion];
}
