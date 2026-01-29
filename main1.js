function Gioco(tiri){
    let player1 = 0;
    let player2 = 0;

    for (let i = 0; i < tiri; i++) {
        let player1Roll =  Math.floor(Math.random() * (6 - 1) + 1);
        let player2Roll =  Math.floor(Math.random() * (6 - 1) + 1);

        player1 = player1 + player1Roll
        player2 = player2 + player2Roll

        
    }

    if(player1 > player2){
        return 'se player1 ha vinto con un punteggio pari a ${player1}'
        }else if (player1 > player2){
            return 'player2 ha vinto con un punteggio pari a ${player2}'
        }else {
            return "pareggio con punteggio pari a ${player1}"
        }

}


let tiri = Number(prompt('quanti tiri devono effettuari i giocatori'))
let risultato = Gioco(tiri)
console.log(risultato);

