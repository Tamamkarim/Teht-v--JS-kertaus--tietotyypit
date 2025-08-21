"use strict";
    const luku = parseInt(document.getElementById('luku').value);
    let summa = 0;

    if (isNaN(luku) || luku < 1) {
        document.getElementById('tulos').textContent = "Syötä positiivinen kokonaisluku!";
        return;
    }

    for (let i = 1; i <= luku; i++) {
        summa += i;
    }

    document.getElementById('tulos').textContent = `Lukujen 1 - ${luku} summa on ${summa}.`;