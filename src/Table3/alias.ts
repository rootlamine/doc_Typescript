//Un type alias (alias de type), c’est quand tu donnes un nom personnalisé à un type.

// alias de type objet 

type user = {
    nom: string,
    sexe: string
}

const user1 = {
    nom: "Fatou",
    sexe: "F"
}

// alias de type union

type sexe = "M" | "F"

let hommme: sexe = "M"

// alias de type tableau plus generique

type tableau<T> = T[]

const tabl: tableau <string>= ["lamine", "breukh"]

//alias de type fonction 

type operation = (val1: number, val2: number) => number

const addition: operation = (val1: number, val2: number) => val1 + val2
// console.log(addition(2,5));
