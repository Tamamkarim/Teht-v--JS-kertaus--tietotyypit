"use strict";
const x1  = prompt("anna esimerkki 1");
const y1  = prompt("anna esimerkki 2");



const x2  = prompt("anna esimerkki 3");
const y2  = prompt("anna esimerkki 4");

const etaisyys = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

console.log("Etäisyys: " + etaisyys);

const teksti = ` pisteiden etäisyys on ${etaisyys}`;

document.getElementById("tehtava2").innerText = teksti;
