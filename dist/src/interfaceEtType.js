"use strict";
//Une interface sert à décrire la forme d’un objet : les noms, types, propriétés qu’il doit avoir.
const U1 = {
    name: "Ali",
    nickname: "breukh",
    message(name, nickname) {
        return "bonjour " + name + " " + nickname;
    }
};
const UT = {
    name: "Ali",
    nickname: "breukh",
    message(name, nickname) {
        return "bonjour " + name + " " + nickname;
    }
};
const chati = {
    nom: "Minou",
    age: 4
};
