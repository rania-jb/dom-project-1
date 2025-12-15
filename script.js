// Récupère l'élément HTML qui affiche le prix total
var total_price = document.getElementById('total-price');

// Récupère tous les boutons "+" (ajouter quantité)
var btnPlus = document.getElementsByClassName("fa-plus-circle");

// Récupère tous les boutons "-" (réduire quantité)
var btnMinus = document.getElementsByClassName("fa-minus-circle");

// Récupère tous les boutons "poubelle" (supprimer un article)
var btnDelete = document.getElementsByClassName("fa-trash-alt");

// Récupère tous les boutons "cœur" (like)
var btnLike = document.getElementsByClassName("fa-heart");


/* --------- Bouton "+" : augmenter la quantité --------- */
for (let btn of btnPlus) {
    btn.addEventListener("click", function () {
        // Trouve la carte correspondant au bouton cliqué
        var cardBody = btn.parentElement.parentElement;

        // Récupère la quantité et le prix de cette carte
        var quantity = cardBody.querySelector(".quantity");
        var price = cardBody.querySelector("#item-price");

        // Augmente la quantité de 1
        quantity.textContent = +quantity.textContent + 1;

        // Ajoute le prix de cet article au total
        total_price.textContent = +total_price.textContent + +price.textContent;
    });
}


/* --------- Bouton "-" : réduire la quantité --------- */
for (let btn of btnMinus) {
    btn.addEventListener("click", function () {
        var cardBody = btn.parentElement.parentElement;
        var quantity = cardBody.querySelector(".quantity");
        var price = cardBody.querySelector("#item-price");
        let qte = +quantity.textContent;

        // Si la quantité est supérieure à 0, on la diminue
        if (qte > 0) {
            quantity.textContent = qte - 1;

            // Met à jour le prix total en soustrayant le prix de l'article
            total_price.textContent = +total_price.textContent - +price.textContent;
        }
    });
}


/* --------- Bouton "like" :  --------- */
for (let btn of btnLike) {
    btn.addEventListener("click", function () {
        // Ajoute ou retire la classe 'like' pour changer l'apparence du cœur
        btn.classList.toggle('like');
    });
}


/* --------- Bouton "delete" --------- */
for (let btn of btnDelete) {
    btn.addEventListener('click', function () {
        // Trouve la carte correspondante
        var cardBody = btn.parentElement.parentElement.parentElement;

        // Récupère la quantité et le prix
        var quantity = cardBody.querySelector(".quantity");
        var price = cardBody.querySelector("#item-price");

        // Met à jour le prix total en retirant le coût total de cet article
        total_price.textContent = +total_price.textContent - +quantity.textContent * +price.textContent;

        // Supprime la carte de l'interface
        cardBody.remove();
    });
}
