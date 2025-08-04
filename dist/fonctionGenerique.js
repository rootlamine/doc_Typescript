"use strict";
/*
    Une fonction générique est une fonction qui fonctionne avec différents types sans perdre les avantages de vérification de type.

    Au lieu d’écrire plusieurs fonctions pour string, number, etc., tu écris une seule fonction avec un paramètre de type générique.

    Elle consiste a definir des algorithmes identiques operant sur des donnees de types differents
*/
function maMessage(valeur) {
    return valeur;
}
// console.log(maMessage<string>("lamine"))
function tirage(elements) {
    return elements[Math.floor(Math.random() * elements.length)];
}
const tab1 = ["Ali", "Lamine", "Fallou", "Khouss"];
const tab2 = [23, 45, 556, 879, 1, 9];
// console.log(tirage<string>(tab1));
// console.log(tirage<number>(tab2));
function affiche(value) {
    console.log(value["nom"]);
}
let el1 = {
    nom: "lamine",
    domaine: "dev"
};
affiche(el1);
function myShow(obj, cle) {
    return obj[cle];
}
console.log(myShow(el1, "domaine"));
