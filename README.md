# Lexique français – arabe

Aide-mémoire français → arabe littéraire entièrement vocalisé : une carte par mot ou expression, avec transcription, sens littéral, variantes (féminin, pluriel…) et réponses d'usage.

- Recherche en français, en arabe (avec ou sans voyelles) ou en phonétique (`choukran`, `salam alikoum`…).
- Toucher un texte arabe le fait lire par la synthèse vocale de l'appareil (voix arabe à installer si absente).
- PWA installable, fonctionne hors ligne.

## Ajouter une entrée

Tout le contenu est dans `data.js` : une entrée = une carte.

```js
{id:'merci', fr:'Merci', cat:'Politesse', o:[
  {ar:'شُكْرًا', tr:'shukran', lit:'« (Par) remerciement »', note:'…', alias:'choukran',
   v:[['À une femme','…','…']],          // variantes : [libellé, arabe, transcription]
   r:[{ar:'عَفْوًا', tr:'ʿafwan', lit:'…'}]} // réponses : même structure qu'une option
]}
```

Après une modification, incrémenter `CACHE` dans `sw.js` n'est utile que si les polices ou icônes changent : `index.html` et `data.js` sont servis réseau d'abord.
