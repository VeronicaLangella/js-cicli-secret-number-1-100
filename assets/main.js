console.log("script caricato");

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