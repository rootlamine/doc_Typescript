"use strict";
// c'est une methode qui permet de retouner le premier element qui remplit une condition defini dans le calback. il est une methode sur les tanleaux
const chaine = ["lamine", "breukh", "moless", "kheuuuu"];
let valeurTrouver = chaine.find(element => element === "moless");
console.log(valeurTrouver);
const tabobj = [
    { nom: "Tall", prenom: "Ali" },
    { nom: "Thiam", prenom: "lamine" },
    { nom: "Ngom", prenom: "Kouss" },
    { nom: "Fall", prenom: "Sidy" },
];
let result = tabobj.find(element => element.nom === "Tall");
console.log(result);
