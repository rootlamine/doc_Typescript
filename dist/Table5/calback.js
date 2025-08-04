"use strict";
// un calback c'est une fonction qui est passer en parametre sur une autre fonction
function additionCall(val1, val2) {
    return val1 + val2;
}
function calcule(val1, val2, calback) {
    return calback(val1, val2);
}
console.log(calcule(2, 4, additionCall));
