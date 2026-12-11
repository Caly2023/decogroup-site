# DECO GROUP

Site vitrine statique de DECO GROUP (upcycling, Dakar) : HTML, CSS et JavaScript, sans étape de build ni dépendance.

## Structure

```
index.html        Accueil
a-propos.html     À propos (fondateur, histoire, valeurs)
boutique.html     Catalogue filtrable par catégorie
processus.html    Processus de transformation
b2b.html          Offre B2B
blog.html         Articles
contact.html      Contact (formulaire, ?type=collecte|partenariat|devis)
styles.css        Styles : tokens du design system dans :root, thème sombre via [data-theme="dark"]
products.js       Catalogue des produits (tableau products)
script.js         Interactions communes (menu, thème, cartes produits, fiche produit, formulaires)
PRODUCTS.md       Fiches produits de référence
images/brand      Logo et photos de la marque
images/partners   Logos des partenaires
images/products   Photos produits en WebP, grande taille et version -600
favicon.ico, robots.txt
```

`products.js` doit être chargé avant `script.js` sur les pages qui affichent des produits (accueil et boutique).

## Développement

Ouvrir `index.html` dans un navigateur, ou servir le dossier avec n'importe quel serveur statique.

En-tête, menu mobile et pied de page sont recopiés à l'identique dans chaque page : une modification doit être reportée sur les sept fichiers HTML.

## Ajouter un produit

1. Déposer la photo dans `images/products/` en deux tailles : `<code>.webp` (jusqu’à 1200 px de large) et `<code>-600.webp` (600 px max).
2. Ajouter une entrée au tableau de `products.js` (id, nom, catégorie `mode`, `mobilier` ou `decor`, prix en FCFA, image, matières, tailles, couleurs, étiquette).

## Notes

- Les formulaires (contact, newsletter) simulent l'envoi : aucun backend n'est branché.
- Les commandes passent par WhatsApp.
