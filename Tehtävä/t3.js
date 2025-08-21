"use strict";
    
    let a = Number(document.getElementById('sivu1').value);
    let b = Number(document.getElementById('sivu2').value);
    let c = Number(document.getElementById('sivu3').value);

    let tulos = "";

    if (!(a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a)) {
        tulos = "Syötä kelvolliset sivujen pituudet!";
    }
    
    else if (a === b && b === c) {
        tulos = "Kolmio on tasasivuinen.";
    }
   
    else if (a === b || a === c || b === c) {
        tulos = "Kolmio on tasakylkinen.";
    }
    //  eri pituiset
    else {
        tulos = "Kolmio on skaleneinen.";
    }

   
    document.getElementById('tulos').textContent = tulos;
