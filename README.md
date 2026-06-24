# Esercizio
Il computer pensa a un numero tra 1 e 100. L'utente indovina. Dopo ogni tentativo sbagliato, il computer dice "Troppo alto" o "Troppo basso" per aiutare l'utente.

## Codifica
```js
const cpuNumber = Math.floor(Math.random() * 100) + 1;
let isFind = false;
while (!isFind) {
    const number = Number(prompt("Che numero ha generato il computer?"));

    if (number === cpuNumber) {

        isFind = true;

        alert("Hai indovinato il numero!");

    } else if (number > cpuNumber) {
        alert("Numero troppo alto");

    } else {
        alert("Numero troppo basso");
    }
};
```