export interface Gladiator {
    id: number,
    nev: string,
    hp: number,
    tamadas: number
    maxHP:number,
    gyozelmekSzama:number,
    legjobb:boolean
}

export interface eredmeny {
    winner: Gladiator,
    loser: Gladiator,
    choice: boolean
}