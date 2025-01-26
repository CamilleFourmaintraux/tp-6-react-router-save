<img src="images/readme/header-small.jpg" >

# C. La navigation vers VideoDetail  <!-- omit in toc -->

**Maintenant que l'on est capables de gérer une navigation "simple", d'une page vers une autre, voyons comment mettre en place une navigation un peu plus complexe, avec passage de paramètres.**

**C'est parti donc pour la navigation `VideoList` <-> `VideoDetail` !**

## Sommaire <!-- omit in toc -->
- [C.1. Remplacement des liens de VideoList](#c1-remplacement-des-liens-de-videolist)
- [C.2. Adaptation de VideoDetail](#c2-adaptation-de-videodetail)


## C.1. Remplacement des liens de VideoList
Pour passer de la liste à la page de détail, on va utiliser le composant `<Link>`. Cela va nous permettre d'alléger le code de la `VideoList`.

1. **Dans `VideoList` commencez par supprimer la prop `onClick`** des `VideoThumbnail` :
	```jsx
	{ videos.map(video => (
		<VideoThumbnail video={video} key={video.id} />
	)) }
	```
	> 🚧 _TS va à nouveau remonter une erreur liée au fait que la prop `onClick` de `VideoThumbnail` est obligatoire (conformément à notre `interface Props`). On va régler ça tout de suite._

2. **Dans le composant `VideoThumbnail` utilisez le composant `<Link>` pour permettre que  lorsqu'on clique sur une vignette notre app affiche la page détail de la vidéo associée**.

	> 💡 _Pour connaître la valeur à renseigner dans la prop `to=` du `<Link>`, référez vous à ce que vous avez mis dans le `Navigator` comme route pour le `VideoDetail`._

	> ℹ️ _Pensez à mettre à jour les props de `VideoThumbnail` (et l'`interface` associée) pour régler l'erreur détectée juste avant._

	> ℹ️ _Normalement vous pouvez corriger les erreurs de typage de VideoList maintenant !_

A ce stade, lorsqu'on clique sur une vignette, la `VideoList` disparaît mais le **`VideoDetail` ne se charge pas correctement**.

<img src="images/readme/link-error.png" >

Voyons **pourquoi** et **comment** y remédier.

## C.2. Adaptation de VideoDetail
Pour le chargement des données de la vidéo et des commentaires, `VideoDetail` utilise la prop `props.params.id` qui était jusque là passée par notre `Navigator` "maison".

Puisqu'on est passé maintenant à React Router, **cette prop n'existe plus**, et il faut donc changer la façon de récupérer l'id de la vidéo.

A l'étape précédente ([C.1. Remplacement des liens de VideoList](#c1-remplacement-des-liens-de-videolist)) nous avons configuré les composants `<Link>` de nos `VideoThumbnail` pour pointer vers des URLs du type `"/videos/:id"`. Cela signifie que lorsqu'on clique sur ces liens, un paramètre nommé `"id"` est calculé par React Router en fonction de l'URL (_si l'URL est `"/videos/2"`, le paramètre `"id"` vaudra `2`_).

Pour récupérer ce paramètre, il faut utiliser le hook [`useParams()`](https://reactrouter.com/en/main/hooks/use-params) fourni par React Router.

1. **Récupérez l'id de la vidéo demandée grâce au hook [`useParams()` (_doc_)](https://reactrouter.com/start/library/url-values)** (_cf. pdf du cours_)

	> 💡 _Pensez que les valeurs retournées par `useParams` sont toutes des chaînes de caractères (puisque issues de l'URL courante) par conséquent il faudra le caster en number avec [`parseInt()` (mdn)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/parseInt) par exemple._

3. **Une fois l'id correctement récupéré, la page de détail se charge enfin ! Mais pas complètement** : en effet le chargement du fichier mp4 de la vidéo échoue :

	<img src="images/readme/video-error.png" >

	C'est normal : comme on charge la vidéo en **URL "relative"** (`src={'./uploads/' + file}`) et que l'adresse de la page est maintenant http://localhost:8000/videos/2, le navigateur essaie de charger le mp4 sur
	<br>[http://localhost:8000/**videos**/uploads/video1.mp4](http://localhost:8000/videos/uploads/video1.mp4)<br>au lieu de <br>
	http://localhost:8000/uploads/video1.mp4.

	Pour régler le problème, la solution est simple : au lieu de charger le mp4 en relatif, **il suffit de le charger en absolu** en supprimant le `.` au début de l'URL :

	```jsx
	src={'/uploads/' + file}
	```

	<img src="images/readme/screen-01.png" >

4. **Enfin, toujours dans `VideoDetail`, transformez le `backButton` en un composant `<Link>`** qui permette de retourner à la page liste.

	> ℹ️ _Normalement à ce stade vous pouvez supprimer toutes les props du composant `VideoDetail` et satisfaire enfin TypeScript (pour `VideoDetail` au moins)_

Normalement cette fois, c'est bon : vous pouvez naviguer de la page liste vers la page détail et, inversement, de la page détail à la page liste !

## Étape suivante <!-- omit in toc -->
Si tout fonctionne, vous pouvez passer à l'étape suivante : [D. naviguer en programmation : VideoForm](D-VideoForm.md)
