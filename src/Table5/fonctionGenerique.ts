/*
    Une fonction générique est une fonction qui fonctionne avec différents types sans perdre les avantages de vérification de type.

    Au lieu d’écrire plusieurs fonctions pour string, number, etc., tu écris une seule fonction avec un paramètre de type générique.

    Elle consiste a definir des algorithmes identiques operant sur des donnees de types differents
*/

function maMessage<T>(valeur: T): T {
    return valeur
}

// console.log(maMessage<string>("lamine"))


function tirage<T>(elements: Array<T>): T {
    return elements[Math.floor(Math.random() * elements.length)]
}

const tab1: Array<string> = ["Ali", "Lamine", "Fallou", "Khouss"]
const tab2: Array<number> = [23, 45, 556, 879, 1, 9]

// console.log(tirage<string>(tab1));
// console.log(tirage<number>(tab2));

function affiche<T extends {nom: string}>(value: T): void{
    console.log(value["nom"]);
}

type obj = {
    nom: string,
    domaine: string
}

let el1: obj = {
    nom: "lamine",
    domaine: "dev"
}
affiche(el1);


function myShow<T, K extends keyof T>(obj: T, cle: K): T[K]{
    return obj[cle]
}

console.log(myShow(el1, "domaine"));

