let taches = [
    { Text: "lire durant la journee", faite: true },
    { Text: "Regarder la tele", faite: false },
    { Text: "Pratiquer la programmation", faite: true }
];


function afficher() {
    const ul = document.getElementById("liste");
    ul.innerHTML = "";
    
    taches.forEach((taches, index) => {
        const contenu = taches.faite ? `<del>${taches.Text}</del>` : taches.Text;
        ul.innerHTML += `
          <li>
            
            <span onclick="terminer(${index})">${contenu}</span>
            <button onclick="supprimer(${index})">Supprimr</button>
          </li>`;
    });
   
}


function ajouter() {
   
    const champ = document.getElementById("champ");
    taches.push({ texte: champ.value, faite: false });
    champ.value = "";
    afficher();
}


function terminer(index) {
    taches[index].faite = !taches[index].faite;
    afficher();
}


function supprimer(index) {
    taches.splice(index, 1);
    afficher();
}

afficher();