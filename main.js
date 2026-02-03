// Sélectionner les éléments de la page
const video = document.getElementById('video');
const sonBtn = document.getElementById('son-btn');
const metsContainer = document.querySelector('.mets-container');

// Ajouter un événement pour activer/désactiver le son de la vidéo
sonBtn.addEventListener('click', () => {
  if (video.muted) {
    video.muted = false;
    sonBtn.textContent = 'Désactiver le son';
  } else {
    video.muted = true;
    sonBtn.textContent = 'Activer le son';
  }
});

// Ajouter un événement pour afficher les détails d'un met
metsContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('met')) {
    const met = e.target;
    const details = met.querySelector('.details');
    if (details) {
      details.classList.toggle('show');
    }
  }
});

// Ajouter un événement pour ajouter un met au panier
const addToCartBtns = document.querySelectorAll('.add-to-cart');
addToCartBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const met = btn.closest('.met');
    const metName = met.querySelector('h3').textContent;
    const metPrice = met.querySelector('.price').textContent;
    // Ajouter le met au panier (à implémenter)
    console.log(`Ajouter ${metName} au panier pour ${metPrice}`);
  });
});

// Ajouter un événement pour télécharger la recette d'un met
const downloadRecipeBtns = document.querySelectorAll('.download-recipe');
downloadRecipeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const met = btn.closest('.met');
    const metName = met.querySelector('h3').textContent;
    // Télécharger la recette (à implémenter)
    console.log(`Télécharger la recette de ${metName}`);
  });
});