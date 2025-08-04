
//✅ Spread operator (...) => Permet de copier ou fusionner des tableaux ou objets.

// const a: number[] = [1, 2];
// const b: number[] = [...a, 3]; 
// console.log(b);
// // La sortie => [1, 2, 3]
// const obj1 = { name: "Tall", prenom: "Ali"};
// const obj2 = { ...obj1, age: 25 }; 
// console.log(obj2)
// //La sortie => { name: "Ali", age: 25 }


//✅ Type primitif vs référence
/*
    Primitifs => string, number, boolean, null, undefined, symbol → stockés directement.
    Références => object, array, function → stockent une référence en mémoire.
*/

// let a = { name: "Ali" };
// let b = a;
// b.name = "Mamadou";
// console.log(a.name); 
// // "Mamadou" → car `a` et `b` pointent sur le même objet.

//✅ Index properties / Index signature
/* 
    Utilisé pour créer des objets dynamiques. et c'est des contrats a respecter
*/

// interface breukh {
//     [breukhiste: string]: string
// }

// const breukhiste1: breukh =  {
//     AliBreukh: "liguay breukh lanelaa",
//     KhoussBreukh: "bayil breukh bi"
// }

// console.log(breukhiste1.AliBreukh+" ? "+breukhiste1.KhoussBreukh);


//✅ let - const - var
/*
let : variable mutable, portée bloc (à privilégier).

const : constante, ne peut pas être réassignée.

var : ancienne syntaxe (portée fonction) — à éviter.
*/

//✅ Copier un objet typé

// copie de niveau 1 sans object immbriquer, chaque variable a ces propre modification et n'afecte pas l'autre 

// const user = {
//     name: "lamine",
//     age: 23,
// }

// const user2 = {...user}

// user2.age = 25

// console.log(user.age);

// copie profonde , parce que si l'objet  qu'on copie contient des objets imbriquer, la modification de ces derniers affecte tous les variables de copie
// la methode struturedClonne pour palier le probleme

// const user = {
//     name: "lamine",
//     age: 20,
//     info:{
//         note: 18,
//     }
// }

// const user2 = structuredClone(user)

// user2.age = 21

// console.log(user2);

// type user = {
//     nom: string
//     prenom: string
// }   
// const users: user[] = [
//     {nom: "lamine", prenom: "thiam"},
//     {nom: "khouss", prenom: "ngom"}
// ]

// const usersCopie = [...users]

// usersCopie[0].nom = "alpha"

// console.log(users);

// type user = {
//     nom: string
//     prenom: string
// }   
// const users: user[] = [
//     {nom: "lamine", prenom: "thiam"},
//     {nom: "khouss", prenom: "ngom"}
// ]

// const usersCopie =structuredClone(users)

// usersCopie[0].nom = "alpha"

// console.log(usersCopie);


 //✅ Nombre de paramètres variables 
// « variable params » désigne généralement les paramètres de repos d'une signature de fonction.
//  Ces paramètres permettent à une fonction d'accepter un nombre indéfini d'arguments sous forme de tableau.

// function calc(bonus: number, ...tabNote: number[]): number{
//     return tabNote.reduce((a, b) => (a + b), 0) + bonus
// }

// const result = calc(23, 1,3,2,4);

// console.log(result);

//  ✅ Nullish coalescing (??) 

// // Utilisé pour donner une valeur par défaut si la valeur est null ou undefined :

// const a: null = null

// const b = a ?? 4

// console.log(b);

// ✅ Destructuration
// Permet d’extraire des valeurs d’un objet ou tableau facilement.

// const nom: string[] = ["lamine", "bamba", "alpha" ]

// const [val1, val2, val3] = nom

// console.log(val3);

// const user = {
//     namme: "Ali",
//     lastname: "Tall"
// }

// const {namme, lastname} = user

// console.log(namme + " " + lastname);


// const user = {
//     namme: "Ali",
//     lastname: "Tall",
//     note:{
//         math: 16,
//         svt: 18,
//         hg: 14
//     }
// }

// const {namme, lastname, note:{math, svt,hg}} = user

// console.log(namme + " " + lastname+"tu as succecivement math, svt et hg" + " " +math + " " +svt + " " +hg);

// type user = {
//     nom: string
//     prenom: string
// }


// const backend: user[] = [
//     {nom: "thiam", prenom: "lamine"},
//     {nom: "ngom", prenom: "khouss"},
//     {nom: "fallou", prenom: "senghor" }
// ]

// //const [{nom: nom, prenom: prenom}, {nom: nom1, prenom: prenom1}] = backend

// backend.forEach( ({nom, prenom}) => {
//     console.log(nom, prenom);
// });

// //✅ Map
// //Méthode sur les tableaux, permet de transformer chaque élément et cree un nouveau tableau sans modifier le tableau d'origine

// const myTab: number[] = [2, 4, 4]

// const newTab: number[] = myTab.map((valeur) => valeur * 2)

// console.log(newTab);  

/*
    ✅ Table: 3
*/

// ✅ Le type Function (à éviter seul)

// let salut: () => string;

// salut = () => "Bonjour"

// console.log(salut());


// ✅ Surcharge de méthode / fonction

/*
    Définir plusieurs signatures d’une même fonction, selon les types passés.
*/

// function envoyerMessage(val: string) : void;
// function envoyerMessage(val: number) : void;

// function envoyerMessage(val: string | Number){

//     switch (typeof val) {
//         case "string":
//             console.log("Text : ", val);
//             break;
//         case "number":
//             console.log("Number : ", val);
//             break;
//         default:
//             console.log("type bi bakhoul santoul yalah respectewoul sougnou signature");
//             break;
//     }
// }

// envoyerMessage("breukh")
// envoyerMessage(23444)

// envoyerMessage(sjkhgfsh) // erreurrr


// ✅ Types de base : boolean, enum, string

// let actif: boolean = true;

// let nom: string = "Ali Breukh";










