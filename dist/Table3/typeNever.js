"use strict";
/*
    never est un type qui représente des valeurs qui n’arrivent jamais.
    Autrement dit, une fonction ou une expression de type never ne retourne rien du tout, pas même undefined.

    on peut utiliser pour les fonctions qui jet des erreur avec message personnaliser
*/
function probleme(message) {
    throw new Error(message);
}
probleme("dokhoul");
