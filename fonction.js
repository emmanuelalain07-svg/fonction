
// ==========================================
// 1. FONCTIONS DE MANIPULATION DE CHAINES
// ==========================================

// A. Inverser une chaine
function inverserChaine(chaine) {
    return chaine.split("").reverse().join("");
}

// B. Compter les caracteres
function compterCaracteres(chaine) {
    return chaine.length;
}

// C. Mettre la premiere lettre de chaque mot en majuscule
function mettreEnMajuscule(phrase) {
    return phrase
        .toLowerCase()
        .split(" ")
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
        .join(" ");
}


// ==========================================
// 2. FONCTIONS SUR LES TABLEAUX
// ==========================================

// A. Trouver le maximum
function trouverMaximum(tableau) {
    return Math.max(...tableau);
}

// B. Trouver le minimum
function trouverMinimum(tableau) {
    return Math.min(...tableau);
}

// C. Calculer la somme d'un tableau
function sommeTableau(tableau) {
    let somme = 0;

    for (let i = 0; i < tableau.length; i++) {
        somme += tableau[i];
    }

    return somme;
}

// D. Filtrer un tableau
function filtrerTableau(tableau, condition) {
    return tableau.filter(condition);
}


// ==========================================
// 3. FONCTIONS MATHEMATIQUES
// ==========================================

// A. Calculer la factorielle
function factorielle(n) {
    let resultat = 1;

    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }

    return resultat;
}

// B. Verifier si un nombre est premier
function estPremier(n) {
    if (n <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

// C. Generer la suite de Fibonacci
function fibonacci(n) {
    let suite = [];
    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        suite.push(a);

        let suivant = a + b;
        a = b;
        b = suivant;
    }

    return suite;
}


// ==========================================
// 4. TESTS DES FONCTIONS
// ==========================================

console.log("=== MANIPULATION DE CHAINES ===");

console.log(inverserChaine("Bonjour"));
console.log(compterCaracteres("Bonjour"));
console.log(mettreEnMajuscule("bonjour tout le monde"));


console.log("=== FONCTIONS SUR LES TABLEAUX ===");

let nombres = [12, 5, 28, 3, 17];

console.log(trouverMaximum(nombres));
console.log(trouverMinimum(nombres));
console.log(sommeTableau(nombres));

console.log(filtrerTableau(nombres, nombre => nombre > 10));


console.log("=== FONCTIONS MATHEMATIQUES ===");

console.log(factorielle(5));
console.log(estPremier(7));
console.log(estPremier(10));
console.log(fibonacci(10));
