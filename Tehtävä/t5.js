"use strict";
    const luku = prompt("Anna positiivinen kokonaisluku:");

    const summa = 0;


   for (let i = luku; i >= 1; i--) {

         summa += i;
       
   }
   document.querySelector('tulos').textContent = `Lukujen 1 - ${luku} summa on ${summa}.`;




