/** 
    Un enum (abréviation de "enumeration") est un type personnalisé qui permet de donner des noms significatifs à des valeurs constantes.
    Il est utilisé pour représenter un ensemble fini de choix (états, rôles, directions, etc.)
*/
//Enum numerique (par defaut)
enum yonwi {
    touba = 1,
    tivaoun,
    kaolack
}
// console.log(yonwi);
// console.log(yonwi.tivaoun);
// console.log(yonwi[0]);
console.log(Object.keys(yonwi)); // les enums numériques sont bidiréctionnels en JavaScript/TypeScript (ils génèrent un mapping nom <-> valeur, donc 2x plus de clés).



//Enum avec valeur numerique

enum CodeHTTP{
    ok = 200,
    notFound = 404,
    serverError = 500
}
// console.log(CodeHTTP.ok);


//Enum de chaine

enum Role{
    Admin = "ADMIN",
    User = "USER"
}
// console.log(Object.values(Role)); 
// console.log(Role.Admin);





