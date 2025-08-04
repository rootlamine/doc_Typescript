//Une interface sert à décrire la forme d’un objet : les noms, types, propriétés qu’il doit avoir.

interface users {
    name: string,
    nickname: string
    message: (name: string, nickname: string) => string
}

const U1: users = {
    name: "Ali",
    nickname: "breukh",
    message(name, nickname) {
        return "bonjour "+name+" "+nickname
    }
}


// Un type est une façon de donner un nom à n’importe quelle structure de données.
//Il peut faire bien plus que interface .

interface usersWithType {
    name: string,
    nickname: string
    message: (name: string, nickname: string) => string
}

const UT: usersWithType = {
    name: "Ali",
    nickname: "breukh",
    message(name, nickname) {
        return "bonjour "+name+" "+nickname
    }
}

//Ce que type peut faire que interface ne peut pas

type ID = string | number

type coordonnees = [number, number]

type NomOuRien = string | null | undefined

type note = number[]

type action = (action: string, temps: number) => string






