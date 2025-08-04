// un calback c'est une fonction qui est passer en parametre sur une autre fonction

type ope = (a: number, b: number) => number


function additionCall(val1: number, val2: number): number{
    return val1 + val2
}

function calcule(val1: number, val2: number, calback: ope): number{
    return calback(val1, val2)
}


console.log(calcule(2, 4, additionCall));
