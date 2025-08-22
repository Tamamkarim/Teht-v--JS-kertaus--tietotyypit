"use strict";
const movies = [];

let jatka = "kyllä";
while (jatka === "kyllä") {
    const title = prompt("Anna elokuvan nimi:");
    const rating = prompt("Anna elokuvan arvosana (1-5):");


    const movie = {
        title: title,
        rating: rating
    };

    movies.push(movie);

    jatka = prompt("Haluatko lisätä toisen elokuvan? (kyllä/ei)");
}

console.log("Elokuvat:", movies);

