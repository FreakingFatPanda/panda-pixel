# Panda Pixel 🐼

Un thème pour l'app Claude Desktop : deux pandas en pixel art vivent derrière la conversation. Ils voyagent dans 14 lieux, plus de 130 petites histoires s'y jouent, et ils réagissent à ce que fait Claude.

## Ce qu'il fait

**14 lieux**

Les pandas changent de lieu tout seuls, environ tous les 6 épisodes. À chaque arrivée, un panneau affiche le nom du lieu et la montgolfière qui les a amenés s'envole.

| Lieu | Nom pour `/panda lieu` |
| --- | --- |
| la bambouseraie | `bambou` |
| la plage | `plage` |
| les montagnes enneigées | `montagne` ou `neige` |
| la Lune | `espace` ou `lune` |
| le fond de la mer | `ocean` ou `mer` |
| le pays des bonbons | `bonbons` |
| le royaume des nuages | `nuages` ou `ciel` |
| la forêt enchantée | `foret` |
| le désert | `desert` |
| les toits de la ville | `ville` ou `toits` |
| les îles flottantes | `iles` |
| le volcan | `volcan` |
| la grotte de cristal | `cristaux` ou `grotte` |
| le jardin des cerisiers | `cerisiers` ou `japon` |

**132 épisodes**

Un nouvel épisode commence toutes les 1 min 30 (réglable avec `/panda rythme`). Chaque lieu a ses propres épisodes. Les scènes se jouent surtout sur les côtés de l'écran, là où la conversation ne les cache pas.

| Famille | Nombre | Exemples |
| --- | --- | --- |
| Dans le ciel | 19 | dragon, licorne, baleine dans les nuages, phénix, cigogne qui apporte un bébé panda |
| La nuit | 7 | aurore boréale, éclipse, galaxie, comète, pluie d'étoiles filantes |
| Météo | 17 | double arc-en-ciel, pluie de bonbons, lanternes célestes, raviolis qui tombent du ciel |
| Magie | 10 | château dans les nuages, œuf de dragon, fée, fantôme, golem, téléportation |
| En balade | 19 | renard, tortue, conga de petits pandas, panda roux, chevalier contre petit dragon |
| Activités | 36 | guitare, DJ, peinture, ramen, karaté, surf, ping-pong, feu de camp, cache-cache |
| Selon le lieu | 24 | bateau pirate, rover lunaire, pieuvre, chameaux, dragon de lave, yéti, luge |

**Le décor**
- Jour en mode clair, nuit en mode sombre. La nuit, les pandas dorment, sauf s'ils sont occupés.
- Les saisons suivent la date : neige en hiver, pétales au printemps, lucioles en été, feuilles en automne.
- Les fêtes aussi : bonnets à Noël, citrouille à Halloween, feux d'artifice au Nouvel An, cœurs à la Saint-Valentin.

**Les pandas réagissent à la conversation (40 réactions)**
- Pendant que Claude travaille, les pandas font ce qui correspond à l'outil utilisé :
  - une commande : ils tapent à l'ordinateur ;
  - une recherche ou une page web : ils cherchent avec des jumelles ;
  - une modification de fichier : ils peignent un tableau ;
  - une lecture ou une recherche dans les fichiers : ils lisent avec une loupe ;
  - un sous-agent : ils font tourner des engrenages ;
  - un plan ou une liste de tâches : ils empilent des cubes ;
  - une question pour vous : ils se posent des questions.
- Quand une commande lance des tests, ils sautent de joie si les tests passent, et ils sont perplexes s'ils échouent.
- Tous les 4 appels d'outils, un morceau de bambou mangé s'ajoute à la pile.
- Quand une réponse se termine, c'est la fête : confettis, danse, ballons, trophée, tope-là… Après une réponse de plus d'une minute et demie, c'est la grande fête : feu d'artifice, parade ou arc-en-ciel.
- En cas d'erreur, c'est un « oups » : culbute, peau de banane, bonk, nuage de fumée ou glace tombée.
- Si vous interrompez Claude, les pandas bâillent.
- Si vous cliquez sur le fond :
  - à gauche, le grand panda fait un câlin, rougit, dit salut ou éclate de rire ;
  - à droite, le petit fait un salto, une roulade, un bisou ou une toupie ;
  - en haut, un épisode du ciel commence.

**Des transitions douces**
- Un épisode s'efface en fondu pendant que le suivant apparaît.
- Pour changer de lieu, la scène s'estompe puis le nouveau lieu apparaît en douceur.
- Les animations sont plus lentes et plus douces, pour ne pas distraire.

**Le reste du thème**
- Des couleurs vert bambou dans toute l'interface.
- Des bulles de message pixelisées, avec contour et ombre dure.
- Un son facultatif : vent, carillon, et petits sons quand vous envoyez un message ou qu'une réponse se termine. Il s'active avec l'icône de haut-parleur dans la barre de titre de la session.

## Commandes

| Commande | Effet |
| --- | --- |
| `/panda` | Active le thème |
| `/panda off` | Retire le thème |
| `/panda voyage` | Part tout de suite dans un autre lieu |
| `/panda lieu <nom>` | Va dans ce lieu et y reste |
| `/panda lieu auto` | Les pandas recommencent à voyager seuls |
| `/panda lieux` | Liste les lieux |
| `/panda hasard` | Lance un épisode au hasard |
| `/panda events` | Liste tous les épisodes |
| `/panda event <nom>` | Lance un épisode précis (les pandas changent de lieu s'il le faut) |
| `/panda rythme rapide\|normal\|lent` | Un épisode toutes les 40 s, 1 min 30 ou 3 min |
| `/panda fete` | Lance la grande fête |
| `/panda saison auto\|hiver\|printemps\|ete\|automne` | Choisit la saison (`auto` = selon la date) |
| `/panda special auto\|noel\|halloween\|nouvelan\|valentin\|aucun` | Choisit la fête |
| `/panda aide` | Affiche l'aide |

## Installation

Dans une session Claude Code, dans un terminal, ajoutez d'abord le marketplace, puis installez le plugin :

```
/plugin marketplace add LoucasQ2/panda-pixel
```

```
/plugin install panda-pixel@panda-pixel
```

Choisissez ensuite la portée (« user » pour toutes vos sessions).

Depuis un shell :

```
claude plugin marketplace add LoucasQ2/panda-pixel
```

```
claude plugin install panda-pixel@panda-pixel --scope user
```

Dans l'app Claude Desktop : cliquez sur **+** à côté de la zone de message, puis **Plugins**, **Add marketplace** avec `LoucasQ2/panda-pixel`, puis **Add plugin**.

Il faut une version de Claude Desktop qui affiche les fonds animés des plugins. Le thème ne s'affiche pas dans le terminal.

Dans une nouvelle session, le fond apparaît au premier message envoyé : avant, l'app n'a pas encore démarré la session, donc le mod ne tourne pas encore.

## Accessibilité

- Aucun clignotement rapide, et aucune animation brusque : les changements se font en fondu.
- Si votre système demande de réduire les animations, la scène reste immobile et lisible.

## Vie privée

Le mod n'envoie rien sur le réseau. Il garde seulement vos choix dans le stockage local du plugin : saison, fête, lieu, rythme, thème activé ou non. Il ne lit pas le contenu des messages. Il réagit seulement :
- au début et à la fin des réponses ;
- au nom de chaque outil utilisé et au nombre d'appels ;
- pour une commande, au fait qu'elle lance des tests ou non (le texte de la commande n'est ni gardé ni envoyé) ;
- aux clics sur le fond.

## Licence

MIT
