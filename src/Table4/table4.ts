// indexOf : Renvoie l'index de la première occurrence d'un élément dans un tableau, ou -1 s'il n'est pas trouvé.
let fruits = ["pomme", "banane", "mangue"];
console.log(fruits.indexOf("banane")); // 1
console.log(fruits.indexOf("fraise")); // -1

// typeof : Retourne le type d'une variable sous forme de chaîne de caractères.
let ag = 25;
console.log(typeof ag); // "number"

// in : Vérifie si une propriété spécifique existe dans un objet.
let usr = { nom: "Fallou", age: 25 };
console.log("nom" in usr); // true
console.log("adresse" in usr); // false

// instanceof : Vérifie si un objet est une instance d'une classe donnée.
class Perso {}
let pe = new Perso();
console.log(pe instanceof Perso); // true

// Union de types : Permet de gérer des valeurs pouvant avoir plusieurs types différents.
function afficher(val: string | number) {
  if (typeof val === "string") {
    console.log(val.toUpperCase());
  } else {
    console.log(val.toFixed(2));
  }
}
afficher("hello"); // HELLO
afficher(10);      // 10.00

// forEach : Exécute une fonction pour chaque élément d'un tableau.
let nums = [1, 2, 3];
nums.forEach(n => console.log(n * 2)); 
// 2, 4, 6

// lastIndexOf : Renvoie l'index de la dernière occurrence d'un élément dans un tableau.
let fruit = ["pomme", "banane", "pomme"];
console.log(fruit.lastIndexOf("pomme")); // 2

// every : Vérifie si tous les éléments du tableau remplissent une condition donnée.
let agees = [20, 25, 30];
console.log(agees.every(a => a >= 18)); // true

// unshift : Ajoute un ou plusieurs éléments au début d’un tableau.
let frui = ["banane"];
frui.unshift("pomme", "mangue");
console.log(frui); // ["pomme", "mangue", "banane"]

// sort : Trie les éléments d’un tableau (par défaut de façon alphabétique, ou selon une fonction de comparaison).
let nombres = [4, 2, 10, 1];
nombres.sort((a, b) => a - b);
console.log(nombres); // [1, 2, 4, 10]

// splice : Modifie le contenu d’un tableau (ajoute, supprime ou remplace des éléments à un index donné).
let fru = ["pomme", "banane", "mangue"];
fru.splice(1, 1, "fraise"); // Remplace "banane" par "fraise"
console.log(fru); // ["pomme", "fraise", "mangue"]

// filter : Crée un tableau contenant uniquement les éléments qui satisfont une condition.
let numes = [1, 2, 3, 4];
let pairs = numes.filter(n => n % 2 === 0);
console.log(pairs); // [2, 4]

// shift : Supprime et retourne le premier élément d’un tableau.
let fr = ["pomme", "banane"];
console.log(fr.shift()); // "pomme"
console.log(fr); // ["banane"]

// reduce : Réduit un tableau à une seule valeur en appliquant une fonction d'accumulation.
let nume = [1, 2, 3, 4];
let somme = nume.reduce((acc, val) => acc + val, 0);
console.log(somme); // 10

// join : Fusionne tous les éléments d’un tableau en une chaîne de caractères, séparés par le séparateur donné.
let mots = ["Bonjour", "tout", "le", "monde"];
console.log(mots.join(" ")); // "Bonjour tout le monde"

// reduceRight / reduce : Appliquent une fonction d'accumulation sur un tableau, de droite à gauche ou de gauche à droite.
let mot = ["a", "b", "c"];
console.log(mot.reduceRight((acc, val) => acc + val)); // "cba"
console.log(mot.reduce((acc, val) => acc + val)); // "abc"

// concat : Fusionne plusieurs tableaux en un seul.
let t1 = [1, 2];
let t2 = [3, 4];
console.log(t1.concat(t2)); // [1, 2, 3, 4]

// some : Vérifie si au moins un élément du tableau satisfait une condition.
let annees = [16, 20, 17];
console.log(annees.some(a => a >= 18)); // true

// pop : Supprime et retourne le dernier élément d’un tableau.
let fruis = ["pomme", "banane"];
console.log(fruis.pop()); // "banane"
console.log(fruis); // ["pomme"]
