"use strict";
/**
    Un enum (abréviation de "enumeration") est un type personnalisé qui permet de donner des noms significatifs à des valeurs constantes.
    Il est utilisé pour représenter un ensemble fini de choix (états, rôles, directions, etc.)
*/
//Enum numerique (par defaut)
var yonwi;
(function (yonwi) {
    yonwi[yonwi["touba"] = 1] = "touba";
    yonwi[yonwi["tivaoun"] = 2] = "tivaoun";
    yonwi[yonwi["kaolack"] = 3] = "kaolack";
})(yonwi || (yonwi = {}));
// console.log(yonwi);
// console.log(yonwi.tivaoun);
// console.log(yonwi[0]);
console.log(Object.keys(yonwi)); // les enums numériques sont bidiréctionnels en JavaScript/TypeScript (ils génèrent un mapping nom <-> valeur, donc 2x plus de clés).
//Enum avec valeur numerique
var CodeHTTP;
(function (CodeHTTP) {
    CodeHTTP[CodeHTTP["ok"] = 200] = "ok";
    CodeHTTP[CodeHTTP["notFound"] = 404] = "notFound";
    CodeHTTP[CodeHTTP["serverError"] = 500] = "serverError";
})(CodeHTTP || (CodeHTTP = {}));
// console.log(CodeHTTP.ok);
//Enum de chaine
var Role;
(function (Role) {
    Role["Admin"] = "ADMIN";
    Role["User"] = "USER";
})(Role || (Role = {}));
// console.log(Object.values(Role)); 
// console.log(Role.Admin);
