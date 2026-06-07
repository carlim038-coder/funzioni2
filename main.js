function stampaFizzBuzz(N) {
    for (let i = 1; i <= N; i++) {
        // Controlliamo prima il 15 (o 3 e 5 insieme) per evitare errori di logica
        if (i % 15 === 0) {
            console.log("fizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

// Esempio di utilizzo: stampiamo i numeri fino a 20
stampaFizzBuzz(20);