<img src="images/readme/header-small.jpg" >

# C. Action creators  <!-- omit in toc -->

## Sommaire <!-- omit in toc -->
- [C.1. Principe](#c1-principe)
- [C.2. Mise en oeuvre de `push`](#c2-mise-en-oeuvre-de-push)


## C.1. Principe
On sait maintenant déclencher une navigation au clic sur un lien grâce au composant `<Link>`. Mais parfois on a besoin de changer de page en programmation, par exemple après la soumission d'un formulaire.

Dans ce cas ce n'est pas un composant `<Link>` que l'on va utiliser mais un **action creator** fourni par `connected-react-router` : [`push`](https://github.com/supasate/connected-react-router/blob/master/FAQ.md#how-to-navigate-with-redux-action)


## C.2. Mise en oeuvre de `push`

Utilisez l'action creator `push` pour rediriger l'utilisateur après la l'enregistrement d'une vidéo depuis le `VideoForm`.

Voilà c'est terminé !

<img src="images/readme/resultat-final.gif" />

