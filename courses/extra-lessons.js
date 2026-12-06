window.eduardingoCourses = window.eduardingoCourses || [];

const extraQuestion = ([prompt, choices, answer, explanation]) => ({
  type: 'choice',
  prompt,
  choices,
  answer,
  explanation,
});

const extraLesson = (courseId, id, title, goal, explanation, questions, dialogue) => ({
  id: `extra-${courseId}-${id}`,
  title,
  goal,
  explanation,
  questions: questions.map(extraQuestion),
  isSupplementary: true,
  ...(dialogue ? { dialogue: dialogue.map(([speaker, text]) => ({ speaker, text })) } : {}),
});

const practiceLessons = {
  'a1-communication': [
    extraLesson('a1-communication', 'polite-requests', 'Pratique extra · Demander poliment', 'Choisir une formule adaptée à une situation courante.', ['Pour demander un service, « je voudrais » et « est-ce que vous pouvez… ? » sont des formules polies.', 'On peut préciser sa demande avec s’il vous plaît, une question simple ou une courte explication.'], [
      ['Quelle demande est la plus polie ?', ['Je veux un billet.', 'Je voudrais un billet, s’il vous plaît.', 'Donne-moi un billet.'], 'Je voudrais un billet, s’il vous plaît.', '« Je voudrais » et « s’il vous plaît » rendent la demande polie.'],
      ['Complétez : ___ vous pouvez répéter, s’il vous plaît ?', ['Est-ce que', 'Pourquoi', 'Combien'], 'Est-ce que', '« Est-ce que » permet de former une question polie.'],
      ['Vous n’avez pas compris. Que dites-vous ?', ['Je ne comprends pas. Vous pouvez répéter ?', 'Je comprends tout.', 'Je pars maintenant.'], 'Je ne comprends pas. Vous pouvez répéter ?', 'La phrase explique le problème et demande de répéter.'],
      ['Quelle formule convient pour terminer une demande ?', ['Merci beaucoup.', 'À gauche.', 'Il est midi.'], 'Merci beaucoup.', '« Merci beaucoup » est une formule naturelle après un service.'],
    ]),
    extraLesson('a1-communication', 'ask-directions', 'Pratique extra · Demander son chemin', 'Comprendre et demander des indications simples.', ['Pour demander un itinéraire, on peut dire « Pour aller à… ? » ou « Où se trouve… ? ».', 'À gauche, à droite, tout droit et près de servent à décrire un trajet.'], [
      ['Comment demander où est la gare ?', ['Où se trouve la gare ?', 'Quand mange la gare ?', 'Qui est la gare ?'], 'Où se trouve la gare ?', '« Où se trouve… ? » demande la position d’un lieu.'],
      ['« Continuez tout droit » signifie…', ['Avancez sans tourner.', 'Tournez à gauche.', 'Revenez au départ.'], 'Avancez sans tourner.', 'Tout droit indique de continuer dans la même direction.'],
      ['La boulangerie est à droite. De quel côté est-elle ?', ['À droite.', 'À gauche.', 'Derrière vous.'], 'À droite.', 'La phrase indique directement le côté droit.'],
      ['Complétez : La poste est ___ de la mairie.', ['près', 'hier', 'beaucoup'], 'près', '« Près de » indique qu’un lieu n’est pas loin.'],
    ]),
  ],
  'a1-grammar': [
    extraLesson('a1-grammar', 'questions-words', 'Pratique extra · Poser des questions', 'Choisir le mot interrogatif qui correspond à l’information cherchée.', ['Qui interroge sur une personne ; où sur un lieu ; quand sur le moment ; combien sur une quantité ou un prix.', 'Dans une question avec est-ce que, l’ordre sujet-verbe reste simple : « Où est-ce que tu habites ? ».'], [
      ['___ habites-tu ?', ['Où', 'Qui', 'Combien'], 'Où', 'On demande un lieu : le mot interrogatif est « où ».'],
      ['___ arrive le train ?', ['Quand', 'Où', 'Comment'], 'Quand', 'On demande le moment de l’arrivée : « quand ».'],
      ['___ coûte ce livre ?', ['Combien', 'Qui', 'Pourquoi'], 'Combien', '« Combien coûte… ? » demande un prix.'],
      ['___ est cette personne ?', ['Qui', 'Où', 'Quand'], 'Qui', '« Qui » interroge sur une personne.'],
    ]),
    extraLesson('a1-grammar', 'negation-review', 'Pratique extra · Dire ce qu’on ne fait pas', 'Former une négation simple au présent.', ['Au présent, ne… pas encadre généralement le verbe : « Je ne parle pas anglais ».', 'Devant une voyelle, ne devient n’ : « Elle n’habite pas ici ».'], [
      ['Choisissez la phrase négative correcte.', ['Je ne parle pas italien.', 'Je pas parle italien.', 'Je ne pas parle italien.'], 'Je ne parle pas italien.', 'La négation encadre le verbe : ne parle pas.'],
      ['Complétez : Il ___ aime ___ le café.', ['n’ / pas', 'ne / jamais pas', 'pas / n’'], 'n’ / pas', 'Devant « aime », ne s’élide : « n’aime pas ».'],
      ['« Nous travaillons le dimanche » au négatif :', ['Nous ne travaillons pas le dimanche.', 'Nous travaillons ne pas le dimanche.', 'Nous pas travaillons dimanche.'], 'Nous ne travaillons pas le dimanche.', 'La négation se place autour du verbe « travaillons ».'],
      ['Complétez : Tu ___ habites ___ à Lyon.', ['n’ / pas', 'ne / pas de', 'pas / ne'], 'n’ / pas', 'Devant « habites », on écrit « n’habites pas ».'],
    ]),
  ],
  'a1-vocabulary': [
    extraLesson('a1-vocabulary', 'daily-routine', 'Pratique extra · La journée', 'Associer les moments de la journée aux activités courantes.', ['Le matin, on se réveille et on prend le petit-déjeuner ; le soir, on dîne puis on se couche.', 'Les verbes pronominaux s’emploient avec un pronom : se lever, se préparer, se coucher.'], [
      ['Quand prend-on généralement le petit-déjeuner ?', ['Le matin.', 'À minuit.', 'Après le dîner.'], 'Le matin.', 'Le petit-déjeuner est le repas du matin.'],
      ['Que signifie « se coucher » ?', ['Aller au lit.', 'Se réveiller.', 'Préparer le déjeuner.'], 'Aller au lit.', '« Se coucher » signifie aller au lit pour dormir.'],
      ['Quel repas prend-on le soir ?', ['Le dîner.', 'Le petit-déjeuner.', 'Le goûter du matin.'], 'Le dîner.', 'Le dîner est le repas du soir.'],
      ['Complétez : Je me ___ à sept heures.', ['réveille', 'déjeune', 'dors déjà'], 'réveille', 'On dit « se réveiller » pour quitter le sommeil.'],
    ]),
    extraLesson('a1-vocabulary', 'food-shopping', 'Pratique extra · Au marché', 'Nommer des produits et demander une quantité.', ['Au marché, on achète des fruits, des légumes, du fromage ou du pain.', 'Pour une quantité précise, on utilise un kilo de, une bouteille de ou une tranche de.'], [
      ['Quel produit est un légume ?', ['Une carotte.', 'Une poire.', 'Un raisin.'], 'Une carotte.', 'La carotte est un légume ; la poire et le raisin sont des fruits.'],
      ['Complétez : un kilo ___ pommes.', ['de', 'à', 'en'], 'de', 'Après une quantité, on utilise généralement « de ».'],
      ['Où achète-t-on souvent une baguette ?', ['À la boulangerie.', 'À la pharmacie.', 'À la gare.'], 'À la boulangerie.', 'La boulangerie vend le pain et les baguettes.'],
      ['Que demande-t-on pour acheter du fromage en petite quantité ?', ['Une tranche de fromage.', 'Un billet de fromage.', 'Une station de fromage.'], 'Une tranche de fromage.', 'Une tranche est une portion coupée finement.'],
    ]),
  ],
  'a2-communication': [
    extraLesson('a2-communication', 'tell-anecdote', 'Pratique extra · Raconter une anecdote', 'Organiser un récit bref avec des repères temporels.', ['Un récit clair situe d’abord le moment et le lieu, puis présente les événements dans leur ordre.', 'Hier, d’abord, ensuite, tout à coup et finalement aident à suivre l’histoire.'], [
      ['Quel mot situe l’histoire dans le passé ?', ['Hier.', 'Demain.', 'Bientôt.'], 'Hier.', '« Hier » situe l’action dans le passé.'],
      ['Quel connecteur annonce généralement la première étape ?', ['D’abord.', 'Pourtant.', 'Enfin.'], 'D’abord.', '« D’abord » introduit le premier événement.'],
      ['Choisissez l’ordre logique.', ['D’abord le départ, ensuite le voyage, finalement l’arrivée.', 'Finalement le départ, d’abord l’arrivée.', 'Ensuite le départ, finalement avant.'], 'D’abord le départ, ensuite le voyage, finalement l’arrivée.', 'Les connecteurs organisent les étapes dans un ordre cohérent.'],
      ['« Tout à coup » annonce…', ['Un événement soudain.', 'Une habitude quotidienne.', 'Une conclusion prévue.'], 'Un événement soudain.', '« Tout à coup » signale quelque chose qui arrive brusquement.'],
    ]),
    extraLesson('a2-communication', 'give-advice', 'Pratique extra · Conseiller quelqu’un', 'Donner un conseil simple et expliquer pourquoi.', ['Pour conseiller, on peut employer « tu devrais… », « il faut… » ou « à ta place, je… ».', 'Une raison introduite par parce que rend le conseil plus utile.'], [
      ['Quelle phrase donne un conseil ?', ['Tu devrais réserver à l’avance.', 'Tu as réservé hier.', 'Réserve était demain.'], 'Tu devrais réserver à l’avance.', '« Tu devrais » est une formule courante pour donner un conseil.'],
      ['Complétez : Il ___ boire de l’eau quand il fait chaud.', ['faut', 'est', 'a'], 'faut', 'L’expression impersonnelle est « il faut + infinitif ».'],
      ['Quelle suite explique une raison ?', ['… parce que le musée ferme tôt.', '… malgré il est fermé.', '… avant que hier.'], '… parce que le musée ferme tôt.', '« Parce que » introduit une cause.'],
      ['À ta place, je ___ le train de huit heures.', ['prendrais', 'prendre', 'prends hier'], 'prendrais', 'Après « à ta place », le conditionnel « prendrais » formule un conseil.'],
    ]),
  ],
  'a2-grammar': [
    extraLesson('a2-grammar', 'passe-compose-imparfait', 'Pratique extra · Récit au passé', 'Distinguer une action ponctuelle d’un contexte ou d’une habitude passée.', ['Le passé composé présente souvent un événement terminé ; l’imparfait décrit une situation, une habitude ou un arrière-plan.', 'Exemple : « Il pleuvait quand le train est arrivé ».'], [
      ['Complétez : Il ___ quand le téléphone a sonné.', ['dormait', 'a dormi soudainement depuis', 'dormira'], 'dormait', 'L’imparfait décrit l’action en cours ; le téléphone a sonné au passé composé.'],
      ['Hier, nous ___ le musée puis nous sommes rentrés.', ['avons visité', 'visitions chaque jour', 'visiterons'], 'avons visité', 'La visite est un événement terminé : passé composé.'],
      ['Quelle phrase décrit une habitude passée ?', ['Quand j’étais petit, je jouais dehors.', 'Hier, j’ai joué une partie.', 'Demain, je jouerai.'], 'Quand j’étais petit, je jouais dehors.', '« Quand j’étais petit » situe une habitude dans le passé.'],
      ['Complétez : Le soleil ___ déjà quand nous sommes partis.', ['brillait', 'a brillé une fois', 'brillera'], 'brillait', 'L’imparfait décrit le décor au moment du départ.'],
    ]),
    extraLesson('a2-grammar', 'y-en-pronouns', 'Pratique extra · Les pronoms y et en', 'Remplacer un lieu ou un complément introduit par de.', ['Y remplace souvent un lieu introduit par à : « Je vais à Paris » → « J’y vais ».', 'En remplace souvent un complément introduit par de ou une quantité : « Tu veux du thé ? » → « Tu en veux ».'], [
      ['« Tu vas au marché ? » — Oui, j’___ vais.', ['y', 'en', 'le'], 'y', 'Y remplace ici le lieu « au marché ».'],
      ['« Tu as des frères ? » — Oui, j’___ ai deux.', ['en', 'y', 'leur'], 'en', 'En reprend « des frères » et la quantité « deux ».'],
      ['Remplacez « de ce livre » : Elle parle de ce livre.', ['Elle en parle.', 'Elle y parle.', 'Elle le parle de.'], 'Elle en parle.', 'En remplace le complément introduit par « de ».'],
      ['« Il pense à son examen. » — Il ___ pense.', ['y', 'en', 'les'], 'y', 'Y reprend ici le complément introduit par « à ».'],
    ]),
  ],
  'a2-vocabulary': [
    extraLesson('a2-vocabulary', 'travel-problems', 'Pratique extra · Les imprévus du voyage', 'Décrire un retard, une réservation ou un bagage perdu.', ['Un train peut être en retard ou supprimé ; un bagage peut être perdu ou endommagé.', 'À l’accueil, préciser le numéro de réservation et le problème facilite la recherche d’une solution.'], [
      ['Un train « supprimé »…', ['ne circule pas.', 'arrive en avance.', 'change de quai uniquement.'], 'ne circule pas.', 'Un train supprimé ne part pas comme prévu.'],
      ['Où signale-t-on généralement une valise perdue à l’aéroport ?', ['Au comptoir des bagages.', 'À la boulangerie.', 'Au guichet de la poste.'], 'Au comptoir des bagages.', 'Le service bagages aide à retrouver une valise perdue.'],
      ['Quel document aide à retrouver une réservation ?', ['Le numéro de réservation.', 'La météo du jour.', 'Le menu du restaurant.'], 'Le numéro de réservation.', 'Le numéro permet au personnel d’identifier le dossier.'],
      ['Un billet « échangeable » peut être…', ['modifié contre un autre billet selon les conditions.', 'utilisé uniquement à pied.', 'jeté sans remplacement.'], 'modifié contre un autre billet selon les conditions.', 'Échangeable signifie qu’un échange est possible sous certaines conditions.'],
    ]),
    extraLesson('a2-vocabulary', 'health-and-wellbeing', 'Pratique extra · Santé et bien-être', 'Décrire un symptôme courant et demander de l’aide.', ['Une douleur peut être légère ou forte ; on peut avoir mal à la tête, à la gorge ou au ventre.', 'Pour obtenir de l’aide, décrivez depuis quand le symptôme a commencé et ce qui l’aggrave.'], [
      ['« J’ai mal à la gorge » indique une douleur…', ['dans la gorge.', 'au genou.', 'à l’oreille.'], 'dans la gorge.', 'La partie nommée après « à la » est la gorge.'],
      ['Qui peut conseiller un médicament sans ordonnance ?', ['Un pharmacien.', 'Un conducteur de bus.', 'Un réceptionniste.'], 'Un pharmacien.', 'Le pharmacien conseille sur les médicaments et leur usage.'],
      ['« Depuis lundi, je tousse » indique…', ['le début du symptôme.', 'le prix d’un médicament.', 'la durée d’un trajet.'], 'le début du symptôme.', '« Depuis lundi » donne le moment où le symptôme a commencé.'],
      ['Un symptôme « s’aggrave » quand il…', ['devient plus important.', 'disparaît complètement.', 'change de nom.'], 'devient plus important.', 'S’aggraver signifie devenir plus sérieux ou plus intense.'],
    ]),
  ],
  'b1-communication': [
    extraLesson('b1-communication', 'build-an-argument', 'Pratique extra · Défendre une idée', 'Présenter une opinion, un argument et une nuance.', ['Pour structurer une opinion, annoncez votre point de vue, donnez un argument concret, puis reconnaissez éventuellement une limite.', '« D’abord », « en effet », « toutefois » et « en conclusion » rendent le raisonnement plus facile à suivre.'], [
      ['Quel connecteur introduit un exemple justificatif ?', ['En effet.', 'Pourtant.', 'À bientôt.'], 'En effet.', '« En effet » introduit une explication ou une justification.'],
      ['Quelle phrase reconnaît une limite ?', ['Toutefois, cette solution coûte cher.', 'Cette solution est une chaise.', 'D’abord, ensuite hier.'], 'Toutefois, cette solution coûte cher.', '« Toutefois » introduit une réserve ou un contraste.'],
      ['Quelle structure est la plus convaincante ?', ['Opinion, argument, exemple.', 'Exemple, salut, sujet sans lien.', 'Conclusion, puis opinion jamais expliquée.'], 'Opinion, argument, exemple.', 'Un exemple concret soutient l’argument qui justifie l’opinion.'],
      ['Quel connecteur annonce une conclusion ?', ['En conclusion.', 'Par exemple.', 'En revanche.'], 'En conclusion.', 'Cette expression signale la synthèse finale.'],
    ]),
    extraLesson('b1-communication', 'formal-complaint', 'Pratique extra · Écrire une réclamation', 'Rédiger une réclamation claire et courtoise.', ['Un message de réclamation précise la commande ou la date, décrit le problème et formule une demande réaliste.', 'Dans un registre formel, on peut écrire « Je vous contacte au sujet de… » et « Je vous serais reconnaissant de… ».'], [
      ['Quelle ouverture convient à une réclamation formelle ?', ['Je vous contacte au sujet de ma commande.', 'Salut, rends-moi mon argent.', 'Quoi de neuf avec mon colis ?'], 'Je vous contacte au sujet de ma commande.', 'La formule est polie et indique clairement le sujet.'],
      ['Quel détail aide à identifier le dossier ?', ['Le numéro de commande.', 'La couleur du ciel.', 'Le prénom d’un voisin.'], 'Le numéro de commande.', 'Le numéro de commande permet au service client de retrouver l’achat.'],
      ['Quelle demande reste courtoise ?', ['Je vous serais reconnaissant de vérifier la facture.', 'Vous êtes tous incapables.', 'Répondez immédiatement, sinon !'], 'Je vous serais reconnaissant de vérifier la facture.', 'La formule exprime une demande ferme sans agressivité.'],
      ['Quelle organisation est la plus claire ?', ['Contexte, problème, demande.', 'Insultes, sujet différent, signature.', 'Demande sans expliquer le problème.'], 'Contexte, problème, demande.', 'Le lecteur comprend les faits puis la solution attendue.'],
    ]),
  ],
  'b1-grammar': [
    extraLesson('b1-grammar', 'relative-pronouns', 'Pratique extra · Relier avec qui, que et dont', 'Choisir le pronom relatif correspondant à sa fonction.', ['Qui reprend le sujet du verbe relatif ; que reprend son complément direct ; dont remplace un complément introduit par de.', 'Exemple : « le livre dont je parle » car on dit parler de quelque chose.'], [
      ['C’est une collègue ___ travaille à Lyon.', ['qui', 'que', 'dont'], 'qui', 'Le pronom est sujet du verbe « travaille » : on emploie « qui ».'],
      ['Voici le film ___ nous avons vu hier.', ['que', 'qui', 'dont'], 'que', 'Le film est complément direct de « avons vu » : « que ».'],
      ['C’est le sujet ___ elle se souvient.', ['dont', 'que', 'qui'], 'dont', 'On dit « se souvenir de » : le pronom correspondant est « dont ».'],
      ['Le voisin ___ habite en face est médecin.', ['qui', 'que', 'dont'], 'qui', 'Le voisin fait l’action d’habiter : « qui » est sujet.'],
    ]),
    extraLesson('b1-grammar', 'si-hypotheses', 'Pratique extra · Imaginer une situation', 'Former une hypothèse avec si et le conditionnel.', ['Pour imaginer une situation peu probable, on emploie souvent si + imparfait, puis le conditionnel présent.', 'Exemple : « Si j’avais plus de temps, je voyagerais davantage ».'], [
      ['Si nous ___ plus tôt, nous prendrions le train.', ['partions', 'partirons', 'sommes partis'], 'partions', 'Après « si » dans cette hypothèse, on emploie l’imparfait.'],
      ['Si tu avais une voiture, tu ___ à la campagne.', ['irais', 'vas hier', 'allais demain'], 'irais', 'La conséquence hypothétique se met au conditionnel présent.'],
      ['Choisissez la phrase correcte.', ['Si elle habitait ici, elle viendrait souvent.', 'Si elle habiterait ici, elle vient souvent.', 'Si elle habite hier, elle viendrait.'], 'Si elle habitait ici, elle viendrait souvent.', 'La structure est si + imparfait, conditionnel présent.'],
      ['« Si j’étais libre, je t’aiderais » exprime…', ['une hypothèse.', 'un fait passé certain.', 'un ordre direct.'], 'une hypothèse.', 'Le conditionnel présente une conséquence imaginée.'],
    ]),
  ],
  'b1-vocabulary': [
    extraLesson('b1-vocabulary', 'precise-opinions', 'Pratique extra · Nuancer son opinion', 'Exprimer un avis sans le présenter comme une certitude absolue.', ['Pour nuancer, on peut employer « il me semble que », « dans une certaine mesure » ou « probablement ».', 'Ces expressions rendent l’argumentation plus précise et laissent place à d’autres points de vue.'], [
      ['Quelle formule nuance une opinion ?', ['Il me semble que cette mesure serait utile.', 'C’est forcément vrai pour tout le monde.', 'Je refuse d’expliquer mon avis.'], 'Il me semble que cette mesure serait utile.', '« Il me semble que » présente un avis avec prudence.'],
      ['« Dans une certaine mesure » signifie…', ['en partie, mais pas entièrement.', 'toujours et sans exception.', 'à une distance exacte.'], 'en partie, mais pas entièrement.', 'L’expression limite la portée de l’affirmation.'],
      ['Quel adverbe exprime une possibilité plutôt qu’une certitude ?', ['Probablement.', 'Certainement jamais.', 'Exactement hier.'], 'Probablement.', '« Probablement » signale une forte possibilité, pas une certitude absolue.'],
      ['Une réponse « catégorique » est…', ['très ferme et sans nuance.', 'difficile à entendre.', 'toujours interrogative.'], 'très ferme et sans nuance.', 'Catégorique qualifie une affirmation exprimée sans réserve.'],
    ]),
    extraLesson('b1-vocabulary', 'collocations-register', 'Pratique extra · Choisir le bon registre', 'Distinguer une expression familière d’une formulation neutre ou soutenue.', ['Le registre dépend du contexte, de la relation et du destinataire.', 'Dans un courriel professionnel, préférez « je vous contacte » à une formule familière comme « je t’écris vite fait ».'], [
      ['Quelle formule convient à un courriel professionnel ?', ['Je vous prie de trouver le document ci-joint.', 'Tiens, voilà le truc.', 'Yo, regarde ça.'], 'Je vous prie de trouver le document ci-joint.', 'La formulation est polie et adaptée à un échange professionnel.'],
      ['« Un boulot » est plus familier que…', ['un emploi.', 'une candidature.', 'une entreprise.'], 'un emploi.', '« Boulot » est familier ; « emploi » est neutre.'],
      ['Que signifie « prendre une décision » ?', ['Choisir une solution.', 'Déplacer une réunion.', 'Emprunter un dictionnaire.'], 'Choisir une solution.', 'Cette collocation signifie décider entre plusieurs possibilités.'],
      ['Quelle expression est la plus neutre ?', ['Je suis indisponible cet après-midi.', 'Je peux pas, désolé.', 'C’est mort pour moi.'], 'Je suis indisponible cet après-midi.', 'Cette phrase est claire et neutre, adaptée à de nombreux contextes.'],
    ]),
  ],
};

const listeningLessons = {
  'a1-communication': [
    {
      id: 'a1-cafe', title: 'Compréhension orale · Au café', goal: 'Écouter une commande simple et repérer les boissons et le prix.',
      explanation: ['Écoutez une première fois sans lire la transcription. Repérez la commande, puis réécoutez lentement avant de répondre.'],
      dialogue: [['Serveur', 'Bonjour, vous désirez ?'], ['Lina', 'Un café au lait et un croissant, s’il vous plaît.'], ['Serveur', 'Sur place ou à emporter ?'], ['Lina', 'Sur place. Combien ça coûte ?'], ['Serveur', 'Six euros cinquante.'], ['Lina', 'Voilà. Merci beaucoup.']],
      questions: [
        ['Que commande Lina ?', ['Un café au lait et un croissant.', 'Un thé et une tarte.', 'Un jus et un sandwich.'], 'Un café au lait et un croissant.', 'Lina demande un café au lait et un croissant.'],
        ['Lina mange où ?', ['Sur place.', 'Dans le train.', 'À la maison.'], 'Sur place.', 'Elle répond « sur place » à la question du serveur.'],
        ['Combien coûte la commande ?', ['Six euros cinquante.', 'Cinq euros.', 'Sept euros cinquante.'], 'Six euros cinquante.', 'Le serveur annonce six euros cinquante.'],
        ['Que signifie « à emporter » ?', ['Prendre la commande avec soi.', 'Manger gratuitement.', 'Payer demain.'], 'Prendre la commande avec soi.', 'À emporter signifie que l’on ne consomme pas sur place.'],
      ],
    },
    {
      id: 'a1-meet', title: 'Compréhension orale · Faire connaissance', goal: 'Repérer le prénom, l’origine et le lieu d’habitation.',
      explanation: ['Écoutez les informations personnelles et distinguez le pays d’origine de la ville où la personne habite.'],
      dialogue: [['Nora', 'Bonjour, je m’appelle Nora. Et toi ?'], ['Paul', 'Moi, c’est Paul. Tu es française ?'], ['Nora', 'Non, je suis belge, mais j’habite à Lille.'], ['Paul', 'Depuis longtemps ?'], ['Nora', 'Depuis deux ans. Et toi, tu habites ici ?'], ['Paul', 'Oui, dans le centre-ville.']],
      questions: [
        ['Comment s’appelle la première personne ?', ['Nora.', 'Lille.', 'Paul.'], 'Nora.', 'La première personne dit « je m’appelle Nora ».'],
        ['Quelle est la nationalité de Nora ?', ['Belge.', 'Française.', 'Suisse.'], 'Belge.', 'Elle répond qu’elle est belge.'],
        ['Où habite Nora ?', ['À Lille.', 'À Bruxelles.', 'À Paris.'], 'À Lille.', 'Elle précise qu’elle habite à Lille.'],
        ['Depuis combien de temps habite-t-elle là ?', ['Depuis deux ans.', 'Depuis un mois.', 'Depuis dix ans.'], 'Depuis deux ans.', 'Nora dit « depuis deux ans ».'],
      ],
    },
    {
      id: 'a1-bakery', title: 'Compréhension orale · À la boulangerie', goal: 'Comprendre une demande de pain et de pâtisserie.',
      explanation: ['Écoutez les quantités et les produits demandés à la boulangerie.'],
      dialogue: [['Boulangère', 'Bonjour, qu’est-ce qu’il vous faut ?'], ['Marc', 'Deux baguettes et trois croissants, s’il vous plaît.'], ['Boulangère', 'Et avec ceci ?'], ['Marc', 'Une tarte aux pommes aussi.'], ['Boulangère', 'Très bien. Ce sera huit euros.'], ['Marc', 'Je paie par carte.']],
      questions: [
        ['Combien de baguettes Marc achète-t-il ?', ['Deux.', 'Trois.', 'Une.'], 'Deux.', 'Il commande deux baguettes.'],
        ['Combien de croissants demande-t-il ?', ['Trois.', 'Deux.', 'Quatre.'], 'Trois.', 'Marc demande trois croissants.'],
        ['Quel dessert choisit-il ?', ['Une tarte aux pommes.', 'Un gâteau au chocolat.', 'Une glace.'], 'Une tarte aux pommes.', 'Il ajoute une tarte aux pommes.'],
        ['Comment paie-t-il ?', ['Par carte.', 'En espèces.', 'Par chèque.'], 'Par carte.', 'Marc dit « je paie par carte ».'],
      ],
    },
    {
      id: 'a1-directions', title: 'Compréhension orale · Dans la rue', goal: 'Suivre un itinéraire avec des indications simples.',
      explanation: ['Écoutez les directions et retenez les changements de direction et le repère donné.'],
      dialogue: [['Touriste', 'Excusez-moi, où est la gare ?'], ['Passante', 'Continuez tout droit jusqu’au feu.'], ['Touriste', 'Et après le feu ?'], ['Passante', 'Tournez à gauche. La gare est près du parc.'], ['Touriste', 'C’est loin à pied ?'], ['Passante', 'Non, cinq minutes seulement.']],
      questions: [
        ['Quel lieu le touriste cherche-t-il ?', ['La gare.', 'Le parc.', 'La mairie.'], 'La gare.', 'Il demande où se trouve la gare.'],
        ['Que doit-il faire jusqu’au feu ?', ['Continuer tout droit.', 'Tourner à droite.', 'Traverser le parc.'], 'Continuer tout droit.', 'La première indication est « continuez tout droit ».'],
        ['Où doit-il tourner après le feu ?', ['À gauche.', 'À droite.', 'Il ne tourne pas.'], 'À gauche.', 'La passante lui dit de tourner à gauche.'],
        ['Combien de temps faut-il marcher ?', ['Cinq minutes.', 'Dix minutes.', 'Une heure.'], 'Cinq minutes.', 'La passante estime le trajet à cinq minutes.'],
      ],
    },
    {
      id: 'a1-hotel', title: 'Compréhension orale · À l’hôtel', goal: 'Repérer une réservation, la durée et le numéro de chambre.',
      explanation: ['Écoutez les informations d’accueil et notez le nombre de nuits et le numéro de chambre.'],
      dialogue: [['Réceptionniste', 'Bonsoir, vous avez une réservation ?'], ['Émile', 'Oui, au nom de Martin, pour deux nuits.'], ['Réceptionniste', 'Je la trouve. Voici votre clé, chambre 14.'], ['Émile', 'Le petit-déjeuner est compris ?'], ['Réceptionniste', 'Oui, de sept heures à dix heures.'], ['Émile', 'Parfait, merci.']],
      questions: [
        ['Au nom de qui est la réservation ?', ['Martin.', 'Émile.', 'Durand.'], 'Martin.', 'Émile indique une réservation au nom de Martin.'],
        ['Pour combien de nuits ?', ['Deux nuits.', 'Une nuit.', 'Trois nuits.'], 'Deux nuits.', 'Il précise « pour deux nuits ».'],
        ['Quel est le numéro de chambre ?', ['14.', '40.', '4.'], '14.', 'La réceptionniste donne la chambre 14.'],
        ['À quelle heure commence le petit-déjeuner ?', ['À sept heures.', 'À dix heures.', 'À huit heures.'], 'À sept heures.', 'Le petit-déjeuner est servi de sept à dix heures.'],
      ],
    },
    {
      id: 'a1-bus', title: 'Compréhension orale · Prendre le bus', goal: 'Comprendre une destination, un arrêt et un horaire.',
      explanation: ['Repérez le numéro de la ligne, le nom de l’arrêt et le temps d’attente.'],
      dialogue: [['Voyageuse', 'Est-ce que ce bus va au musée ?'], ['Conducteur', 'Oui, prenez la ligne 3.'], ['Voyageuse', 'Je descends à quel arrêt ?'], ['Conducteur', 'À République, dans quatre arrêts.'], ['Voyageuse', 'Le bus part maintenant ?'], ['Conducteur', 'Dans deux minutes.']],
      questions: [
        ['Quelle ligne doit-elle prendre ?', ['La ligne 3.', 'La ligne 4.', 'La ligne 13.'], 'La ligne 3.', 'Le conducteur conseille la ligne 3.'],
        ['Où doit-elle descendre ?', ['À République.', 'Au musée.', 'À la gare.'], 'À République.', 'L’arrêt indiqué est République.'],
        ['Combien d’arrêts reste-t-il ?', ['Quatre.', 'Deux.', 'Trois.'], 'Quatre.', 'Le conducteur dit « dans quatre arrêts ».'],
        ['Dans combien de temps le bus part-il ?', ['Deux minutes.', 'Quatre minutes.', 'Tout de suite.'], 'Deux minutes.', 'Le bus part dans deux minutes.'],
      ],
    },
    {
      id: 'a1-clothes', title: 'Compréhension orale · Dans un magasin', goal: 'Identifier un vêtement, une taille et une couleur.',
      explanation: ['Écoutez les détails du vêtement demandé et la réponse de la vendeuse.'],
      dialogue: [['Vendeuse', 'Bonjour, je peux vous aider ?'], ['Inès', 'Je cherche une chemise bleue, en taille 38.'], ['Vendeuse', 'Nous avons ce modèle en cabine.'], ['Inès', 'Je peux l’essayer ?'], ['Vendeuse', 'Bien sûr. Les cabines sont au fond.'], ['Inès', 'Merci, j’y vais.']],
      questions: [
        ['Quel vêtement Inès cherche-t-elle ?', ['Une chemise.', 'Une jupe.', 'Un manteau.'], 'Une chemise.', 'Elle cherche une chemise.'],
        ['Quelle couleur veut-elle ?', ['Bleue.', 'Blanche.', 'Verte.'], 'Bleue.', 'La chemise recherchée est bleue.'],
        ['Quelle taille demande-t-elle ?', ['38.', '36.', '40.'], '38.', 'Inès demande la taille 38.'],
        ['Où sont les cabines ?', ['Au fond.', 'À l’entrée.', 'À l’étage.'], 'Au fond.', 'La vendeuse indique qu’elles sont au fond.'],
      ],
    },
    {
      id: 'a1-invitation', title: 'Compréhension orale · Une invitation', goal: 'Comprendre une proposition et accepter un rendez-vous.',
      explanation: ['Écoutez le jour, l’heure et le lieu proposés pour la sortie.'],
      dialogue: [['Léo', 'Tu es libre samedi ?'], ['Sara', 'Oui, pourquoi ?'], ['Léo', 'On va au cinéma à dix-huit heures ?'], ['Sara', 'Bonne idée. On se retrouve devant le cinéma ?'], ['Léo', 'Oui, à dix-sept heures quarante-cinq.'], ['Sara', 'D’accord, à samedi !']],
      questions: [
        ['Quel jour ont-ils prévu la sortie ?', ['Samedi.', 'Dimanche.', 'Vendredi.'], 'Samedi.', 'Léo demande si Sara est libre samedi.'],
        ['Où vont-ils ?', ['Au cinéma.', 'Au restaurant.', 'Au musée.'], 'Au cinéma.', 'Léo propose d’aller au cinéma.'],
        ['À quelle heure commence la séance prévue ?', ['À dix-huit heures.', 'À dix-sept heures.', 'À dix-neuf heures.'], 'À dix-huit heures.', 'La séance est prévue à dix-huit heures.'],
        ['À quelle heure se retrouvent-ils ?', ['À dix-sept heures quarante-cinq.', 'À dix-huit heures quinze.', 'À dix-sept heures.'], 'À dix-sept heures quarante-cinq.', 'Ils se donnent rendez-vous quinze minutes avant.'],
      ],
    },
    {
      id: 'a1-pharmacy', title: 'Compréhension orale · À la pharmacie', goal: 'Comprendre un symptôme simple et une recommandation.',
      explanation: ['Écoutez le symptôme, le produit conseillé et la fréquence d’utilisation.'],
      dialogue: [['Pharmacien', 'Bonjour, que puis-je faire pour vous ?'], ['Nina', 'J’ai mal à la gorge depuis hier.'], ['Pharmacien', 'Vous avez de la fièvre ?'], ['Nina', 'Non, seulement mal à la gorge.'], ['Pharmacien', 'Voici des pastilles. Prenez-en trois par jour.'], ['Nina', 'Merci, au revoir.']],
      questions: [
        ['Depuis quand Nina a-t-elle mal ?', ['Depuis hier.', 'Depuis une semaine.', 'Depuis ce matin.'], 'Depuis hier.', 'Elle dit que le symptôme a commencé hier.'],
        ['A-t-elle de la fièvre ?', ['Non.', 'Oui, beaucoup.', 'Elle ne sait pas.'], 'Non.', 'Nina précise qu’elle n’a pas de fièvre.'],
        ['Que lui donne le pharmacien ?', ['Des pastilles.', 'Un sirop pour dormir.', 'Un pansement.'], 'Des pastilles.', 'Le pharmacien propose des pastilles.'],
        ['Combien doit-elle en prendre par jour ?', ['Trois.', 'Deux.', 'Une.'], 'Trois.', 'La recommandation est de trois pastilles par jour.'],
      ],
    },
    {
      id: 'a1-weather', title: 'Compréhension orale · Organiser le week-end', goal: 'Relier la météo à un projet de sortie.',
      explanation: ['Écoutez la prévision et la décision prise pour le week-end.'],
      dialogue: [['Alice', 'On va pique-niquer dimanche ?'], ['Noé', 'La météo annonce de la pluie le matin.'], ['Alice', 'Et l’après-midi ?'], ['Noé', 'Il fera beau après deux heures.'], ['Alice', 'Alors, on se retrouve au parc à trois heures.'], ['Noé', 'Parfait, j’apporte le déjeuner.']],
      questions: [
        ['Quel temps est annoncé le matin ?', ['De la pluie.', 'Du soleil.', 'De la neige.'], 'De la pluie.', 'Noé annonce de la pluie le matin.'],
        ['Quand fera-t-il beau ?', ['Après deux heures.', 'Avant midi.', 'Toute la journée.'], 'Après deux heures.', 'La météo prévoit du beau temps après deux heures.'],
        ['Où se retrouvent-ils ?', ['Au parc.', 'À la gare.', 'Chez Noé.'], 'Au parc.', 'Alice propose le parc comme lieu de rendez-vous.'],
        ['À quelle heure se retrouvent-ils ?', ['À trois heures.', 'À deux heures.', 'À midi.'], 'À trois heures.', 'Ils fixent le rendez-vous à trois heures.'],
      ],
    },
  ],
  'a2-communication': [
    {
      id: 'a2-train-delay', title: 'Compréhension orale · Un train en retard', goal: 'Comprendre un retard, une correspondance et une solution proposée.',
      explanation: ['Repérez la durée du retard et la conséquence pour la correspondance.'],
      dialogue: [['Voyageur', 'Excusez-moi, le train pour Lyon part toujours à 14 h 20 ?'], ['Agent', 'Il a trente minutes de retard.'], ['Voyageur', 'Je vais manquer ma correspondance à Dijon.'], ['Agent', 'Vous pouvez prendre le train suivant, sans frais.'], ['Voyageur', 'À quelle heure part-il ?'], ['Agent', 'À 16 h 05, voie 6.']],
      questions: [
        ['Combien de temps le train est-il en retard ?', ['Trente minutes.', 'Quinze minutes.', 'Une heure.'], 'Trente minutes.', 'L’agent annonce trente minutes de retard.'],
        ['Quelle correspondance le voyageur risque-t-il de manquer ?', ['Celle de Dijon.', 'Celle de Lyon.', 'Celle de Paris.'], 'Celle de Dijon.', 'Il dit qu’il va manquer sa correspondance à Dijon.'],
        ['Quelle solution propose l’agent ?', ['Prendre le train suivant sans frais.', 'Acheter un billet de bus.', 'Annuler le voyage.'], 'Prendre le train suivant sans frais.', 'L’agent autorise le voyageur à prendre le train suivant sans frais.'],
        ['À quelle heure part le train suivant ?', ['À 16 h 05.', 'À 14 h 50.', 'À 16 h 50.'], 'À 16 h 05.', 'L’agent indique 16 h 05 et la voie 6.'],
      ],
    },
    {
      id: 'a2-rental', title: 'Compréhension orale · Un problème de location', goal: 'Repérer un problème dans un logement et convenir d’une réparation.',
      explanation: ['Écoutez le problème signalé, le moment de l’intervention et la solution temporaire.'],
      dialogue: [['Locataire', 'Bonjour, le chauffage ne fonctionne plus depuis hier soir.'], ['Propriétaire', 'Je suis désolé. Le technicien peut passer demain matin.'], ['Locataire', 'Avant dix heures, si possible ?'], ['Propriétaire', 'Oui, il arrivera vers neuf heures.'], ['Locataire', 'Merci. Est-ce que je dois être présent ?'], ['Propriétaire', 'Oui, il aura besoin d’accéder à l’appartement.']],
      questions: [
        ['Quel problème le locataire signale-t-il ?', ['Le chauffage ne fonctionne plus.', 'La fenêtre est cassée.', 'L’eau est coupée.'], 'Le chauffage ne fonctionne plus.', 'Le locataire explique que le chauffage est en panne.'],
        ['Depuis quand ?', ['Depuis hier soir.', 'Depuis ce matin.', 'Depuis une semaine.'], 'Depuis hier soir.', 'Il précise que le problème a commencé hier soir.'],
        ['Quand le technicien passera-t-il ?', ['Demain vers neuf heures.', 'Aujourd’hui à midi.', 'Demain soir.'], 'Demain vers neuf heures.', 'Le propriétaire prévoit l’intervention demain vers neuf heures.'],
        ['Le locataire doit-il être présent ?', ['Oui, pour ouvrir l’appartement.', 'Non, le propriétaire a déjà la clé.', 'Seulement après midi.'], 'Oui, pour ouvrir l’appartement.', 'Le technicien doit accéder au logement.'],
      ],
    },
    {
      id: 'a2-doctor', title: 'Compréhension orale · Chez le médecin', goal: 'Comprendre des symptômes et les consignes données.',
      explanation: ['Écoutez depuis quand la personne est malade et ce que le médecin lui conseille.'],
      dialogue: [['Médecin', 'Qu’est-ce qui vous amène ?'], ['Patient', 'Je tousse depuis trois jours et j’ai mal à la tête.'], ['Médecin', 'Avez-vous pris votre température ?'], ['Patient', 'Oui, hier soir : trente-huit degrés.'], ['Médecin', 'Reposez-vous et buvez beaucoup d’eau.'], ['Patient', 'Je dois revenir quand ?'], ['Médecin', 'Si la fièvre continue après deux jours.']],
      questions: [
        ['Depuis combien de temps le patient tousse-t-il ?', ['Trois jours.', 'Deux jours.', 'Une semaine.'], 'Trois jours.', 'Il dit qu’il tousse depuis trois jours.'],
        ['Quelle température a-t-il mesurée ?', ['38 degrés.', '37 degrés.', '39 degrés.'], '38 degrés.', 'Il a mesuré trente-huit degrés la veille.'],
        ['Que conseille le médecin ?', ['Se reposer et boire de l’eau.', 'Faire du sport intensif.', 'Ne rien boire.'], 'Se reposer et boire de l’eau.', 'Le médecin recommande le repos et une bonne hydratation.'],
        ['Quand doit-il revenir ?', ['Si la fièvre continue après deux jours.', 'Le lendemain matin obligatoirement.', 'Dans un mois.'], 'Si la fièvre continue après deux jours.', 'Le retour est nécessaire si la fièvre persiste au-delà de deux jours.'],
      ],
    },
    {
      id: 'a2-restaurant', title: 'Compréhension orale · Une erreur au restaurant', goal: 'Comprendre une erreur de commande et la réaction du personnel.',
      explanation: ['Écoutez ce qui a été commandé, ce qui arrive et la solution proposée.'],
      dialogue: [['Client', 'Excusez-moi, j’avais commandé le plat végétarien.'], ['Serveuse', 'Je suis désolée, c’est du poulet. Je le rapporte en cuisine.'], ['Client', 'Merci. Je n’ai pas beaucoup de temps.'], ['Serveuse', 'Le bon plat sera prêt dans cinq minutes.'], ['Client', 'Très bien, je vais attendre.'], ['Serveuse', 'Je vous offre le café pour nous excuser.']],
      questions: [
        ['Quel plat le client avait-il commandé ?', ['Le plat végétarien.', 'Du poulet rôti.', 'Une soupe de poisson.'], 'Le plat végétarien.', 'Le client rappelle qu’il avait commandé le plat végétarien.'],
        ['Quel plat a-t-il reçu ?', ['Du poulet.', 'Une salade.', 'Des pâtes.'], 'Du poulet.', 'La serveuse reconnaît que le plat servi est du poulet.'],
        ['Combien de temps faut-il pour préparer le bon plat ?', ['Cinq minutes.', 'Dix minutes.', 'Une demi-heure.'], 'Cinq minutes.', 'La serveuse annonce cinq minutes.'],
        ['Que propose la serveuse en dédommagement ?', ['Un café offert.', 'Un dessert à payer.', 'Un autre restaurant.'], 'Un café offert.', 'Elle offre le café pour s’excuser.'],
      ],
    },
    {
      id: 'a2-holiday-story', title: 'Compréhension orale · Raconter un voyage', goal: 'Suivre un récit de vacances et identifier les événements principaux.',
      explanation: ['Écoutez les repères temporels et distinguez les activités prévues de l’imprévu.'],
      dialogue: [['Maya', 'Alors, ton séjour à Marseille ?'], ['Hugo', 'Très bien. Le premier jour, on a visité le Vieux-Port.'], ['Maya', 'Et le lendemain ?'], ['Hugo', 'Il pleuvait, alors on a visité un musée.'], ['Maya', 'Vous êtes allés aux Calanques ?'], ['Hugo', 'Oui, le dernier jour. Il faisait enfin beau.']],
      questions: [
        ['Qu’ont-ils visité le premier jour ?', ['Le Vieux-Port.', 'Les Calanques.', 'Un château.'], 'Le Vieux-Port.', 'Hugo dit qu’ils ont visité le Vieux-Port le premier jour.'],
        ['Quel temps faisait-il le lendemain ?', ['Il pleuvait.', 'Il neigeait.', 'Il faisait très chaud.'], 'Il pleuvait.', 'La pluie les a conduits à visiter un musée.'],
        ['Où sont-ils allés le dernier jour ?', ['Aux Calanques.', 'Au Vieux-Port.', 'À la gare.'], 'Aux Calanques.', 'Hugo confirme qu’ils sont allés aux Calanques le dernier jour.'],
        ['Pourquoi ont-ils visité un musée ?', ['Parce qu’il pleuvait.', 'Parce qu’il était fermé.', 'Parce qu’ils avaient perdu leur billet.'], 'Parce qu’il pleuvait.', 'La pluie est la raison donnée pour choisir le musée.'],
      ],
    },
    {
      id: 'a2-parcel', title: 'Compréhension orale · Un colis absent', goal: 'Comprendre une livraison manquée et organiser un nouveau passage.',
      explanation: ['Repérez la date de livraison, le motif de l’absence et l’option choisie.'],
      dialogue: [['Employée', 'Bonjour, je vous appelle pour votre colis.'], ['Client', 'Oui, je n’étais pas chez moi hier.'], ['Employée', 'Le livreur peut repasser demain entre 14 et 16 heures.'], ['Client', 'Je travaille à cette heure-là. Puis-je le récupérer au dépôt ?'], ['Employée', 'Bien sûr, il sera disponible dès neuf heures.'], ['Client', 'Parfait, je passerai demain matin.']],
      questions: [
        ['Pourquoi le colis n’a-t-il pas été livré ?', ['Le client était absent.', 'Le colis était trop lourd.', 'L’adresse n’existe pas.'], 'Le client était absent.', 'Le client explique qu’il n’était pas chez lui.'],
        ['Quand le livreur peut-il repasser ?', ['Demain entre 14 et 16 heures.', 'Aujourd’hui avant midi.', 'Demain après 18 heures.'], 'Demain entre 14 et 16 heures.', 'L’employée propose cette plage horaire.'],
        ['Pourquoi le client ne choisit-il pas cette option ?', ['Il travaille à cette heure-là.', 'Il part en voyage.', 'Il n’a pas de téléphone.'], 'Il travaille à cette heure-là.', 'Il dit qu’il travaille pendant l’après-midi.'],
        ['Où ira-t-il chercher le colis ?', ['Au dépôt.', 'À la poste centrale.', 'Chez un voisin.'], 'Au dépôt.', 'Il choisit de récupérer le colis au dépôt.'],
      ],
    },
    {
      id: 'a2-job-interview', title: 'Compréhension orale · Un entretien de stage', goal: 'Repérer l’expérience, les disponibilités et la motivation.',
      explanation: ['Écoutez les informations personnelles et la raison pour laquelle la candidate souhaite ce stage.'],
      dialogue: [['Recruteuse', 'Pourquoi avez-vous choisi notre entreprise ?'], ['Candidate', 'J’ai étudié le tourisme et j’aime organiser des voyages.'], ['Recruteuse', 'Avez-vous déjà travaillé dans une agence ?'], ['Candidate', 'Oui, j’y ai fait un stage de deux mois l’été dernier.'], ['Recruteuse', 'Quand seriez-vous disponible ?'], ['Candidate', 'À partir du premier juin, pendant trois mois.']],
      questions: [
        ['Qu’a étudié la candidate ?', ['Le tourisme.', 'La médecine.', 'La comptabilité.'], 'Le tourisme.', 'Elle dit avoir étudié le tourisme.'],
        ['Où a-t-elle déjà fait un stage ?', ['Dans une agence.', 'Dans un hôtel.', 'Dans un musée.'], 'Dans une agence.', 'Elle a effectué un stage dans une agence.'],
        ['Combien de temps a duré ce stage ?', ['Deux mois.', 'Trois mois.', 'Un an.'], 'Deux mois.', 'La candidate précise deux mois.'],
        ['Quand est-elle disponible ?', ['À partir du premier juin.', 'À partir de septembre.', 'Dès demain.'], 'À partir du premier juin.', 'Elle peut commencer le premier juin.'],
      ],
    },
    {
      id: 'a2-weekend-plan', title: 'Compréhension orale · Préparer une sortie', goal: 'Comprendre des propositions et un changement de programme.',
      explanation: ['Écoutez le plan initial, la contrainte météo et la solution retenue.'],
      dialogue: [['Samir', 'On pourrait faire une randonnée samedi.'], ['Élodie', 'La météo prévoit de l’orage en montagne.'], ['Samir', 'Alors, allons plutôt au musée.'], ['Élodie', 'Il ferme à dix-huit heures, mais on peut déjeuner avant.'], ['Samir', 'Bonne idée. Je réserve une table pour midi.'], ['Élodie', 'Je prends les billets du musée.']],
      questions: [
        ['Quelle était la première proposition ?', ['Faire une randonnée.', 'Aller au cinéma.', 'Visiter un marché.'], 'Faire une randonnée.', 'Samir propose d’abord une randonnée.'],
        ['Pourquoi changent-ils de programme ?', ['Un orage est prévu.', 'Le musée est fermé toute la journée.', 'Ils n’ont pas de voiture.'], 'Un orage est prévu.', 'La météo annonce un orage en montagne.'],
        ['À quelle heure déjeunent-ils ?', ['À midi.', 'À dix-huit heures.', 'À onze heures.'], 'À midi.', 'Samir réserve une table pour midi.'],
        ['Qui prend les billets du musée ?', ['Élodie.', 'Samir.', 'Aucun des deux.'], 'Élodie.', 'Élodie dit qu’elle prendra les billets.'],
      ],
    },
    {
      id: 'a2-neighbour', title: 'Compréhension orale · Parler à un voisin', goal: 'Comprendre une demande liée au bruit et convenir d’un arrangement.',
      explanation: ['Écoutez le problème, l’explication et l’accord final entre les voisins.'],
      dialogue: [['Voisine', 'Bonsoir, votre musique est assez forte.'], ['Voisin', 'Oh, pardon. Je prépare une fête pour demain.'], ['Voisine', 'Je comprends, mais je me lève tôt.'], ['Voisin', 'Je vais baisser le volume tout de suite.'], ['Voisine', 'Merci. À quelle heure finit la fête demain ?'], ['Voisin', 'Vers vingt-deux heures, et je préviendrai les invités.']],
      questions: [
        ['Quel est le problème ?', ['La musique est trop forte.', 'L’ascenseur est en panne.', 'La porte est ouverte.'], 'La musique est trop forte.', 'La voisine explique que la musique est forte.'],
        ['Pourquoi le voisin met-il de la musique ?', ['Il prépare une fête.', 'Il donne un cours.', 'Il déménage.'], 'Il prépare une fête.', 'Il prépare une fête pour le lendemain.'],
        ['Que fait-il immédiatement ?', ['Il baisse le volume.', 'Il annule la fête.', 'Il quitte l’appartement.'], 'Il baisse le volume.', 'Il promet de baisser le volume tout de suite.'],
        ['Vers quelle heure la fête finit-elle ?', ['Vers vingt-deux heures.', 'À minuit.', 'À vingt heures.'], 'Vers vingt-deux heures.', 'Le voisin annonce une fin vers 22 heures.'],
      ],
    },
    {
      id: 'a2-recycling', title: 'Compréhension orale · Trier les déchets', goal: 'Comprendre les consignes de tri et les jours de collecte.',
      explanation: ['Repérez les différents bacs et le jour où les cartons sont ramassés.'],
      dialogue: [['Résidente', 'Excusez-moi, où faut-il mettre les bouteilles en verre ?'], ['Gardien', 'Dans le bac vert, près de l’entrée.'], ['Résidente', 'Et les cartons ?'], ['Gardien', 'Dans le local au sous-sol. La collecte est le jeudi.'], ['Résidente', 'Les piles vont aussi dans le bac vert ?'], ['Gardien', 'Non, il y a une boîte spéciale à l’accueil.']],
      questions: [
        ['Où faut-il déposer les bouteilles en verre ?', ['Dans le bac vert.', 'Dans le local à cartons.', 'À l’accueil.'], 'Dans le bac vert.', 'Le gardien indique le bac vert près de l’entrée.'],
        ['Où met-on les cartons ?', ['Dans le local au sous-sol.', 'Dans le bac vert.', 'Dans la boîte à l’accueil.'], 'Dans le local au sous-sol.', 'Les cartons vont dans le local du sous-sol.'],
        ['Quel jour a lieu la collecte des cartons ?', ['Jeudi.', 'Mardi.', 'Samedi.'], 'Jeudi.', 'Le gardien précise que la collecte a lieu jeudi.'],
        ['Où dépose-t-on les piles ?', ['Dans une boîte spéciale à l’accueil.', 'Dans le bac vert.', 'Avec les cartons.'], 'Dans une boîte spéciale à l’accueil.', 'Les piles ont un point de collecte séparé.'],
      ],
    },
  ],
  'b1-communication': [
    {
      id: 'b1-project-meeting', title: 'Compréhension orale · Réunion de projet', goal: 'Repérer les décisions, les responsabilités et l’échéance.',
      explanation: ['Écoutez qui prend en charge chaque tâche et à quelle date le projet doit être prêt.'],
      dialogue: [['Camille', 'Il nous faut une première version du site pour le 20 mai.'], ['Yanis', 'Je peux préparer les textes et les relire avec l’équipe.'], ['Camille', 'Très bien. Je m’occupe de la maquette et des images.'], ['Yanis', 'Et pour les tests, on les fait quand ?'], ['Camille', 'La semaine suivante, avant la présentation du 2 juin.'], ['Yanis', 'Je bloque déjà un créneau avec les testeurs.']],
      questions: [
        ['Pour quelle date la première version est-elle attendue ?', ['Le 20 mai.', 'Le 2 juin.', 'Le 12 mai.'], 'Le 20 mai.', 'Camille fixe le 20 mai pour la première version.'],
        ['De quoi Yanis s’occupe-t-il ?', ['Des textes.', 'De la maquette.', 'Des images uniquement.'], 'Des textes.', 'Yanis propose de préparer et relire les textes.'],
        ['Qui prépare la maquette et les images ?', ['Camille.', 'Yanis.', 'Les testeurs.'], 'Camille.', 'Camille prend en charge la maquette et les images.'],
        ['Quand les tests auront-ils lieu ?', ['La semaine après le 20 mai.', 'Avant le 20 avril.', 'Après le 2 juin.'], 'La semaine après le 20 mai.', 'Ils prévoient les tests la semaine suivante, avant la présentation du 2 juin.'],
      ],
    },
    {
      id: 'b1-job-interview', title: 'Compréhension orale · Entretien professionnel', goal: 'Comprendre une expérience, une compétence et la motivation du candidat.',
      explanation: ['Repérez le poste précédent, la compétence mise en avant et la raison du changement.'],
      dialogue: [['Recruteur', 'Quelles missions aviez-vous dans votre dernier poste ?'], ['Candidate', 'Je coordonnais une équipe de cinq personnes et suivais les délais.'], ['Recruteur', 'Pourquoi souhaitez-vous rejoindre notre entreprise ?'], ['Candidate', 'Votre projet européen correspond à mon expérience internationale.'], ['Recruteur', 'Quand pourriez-vous commencer ?'], ['Candidate', 'Après un préavis d’un mois.']],
      questions: [
        ['Combien de personnes la candidate coordonnait-elle ?', ['Cinq.', 'Trois.', 'Dix.'], 'Cinq.', 'Elle parle d’une équipe de cinq personnes.'],
        ['Quelle responsabilité mentionne-t-elle ?', ['Suivre les délais.', 'Gérer un restaurant.', 'Former des médecins.'], 'Suivre les délais.', 'Elle coordonnait l’équipe et suivait les délais.'],
        ['Pourquoi le poste l’intéresse-t-il ?', ['Le projet européen correspond à son expérience.', 'Le bureau est près de chez elle.', 'Le poste ne comporte aucune responsabilité.'], 'Le projet européen correspond à son expérience.', 'Elle relie le projet à son expérience internationale.'],
        ['Quand pourrait-elle commencer ?', ['Après un préavis d’un mois.', 'Dès le lendemain.', 'Dans six mois.'], 'Après un préavis d’un mois.', 'Elle doit respecter un préavis d’un mois.'],
      ],
    },
    {
      id: 'b1-remote-work', title: 'Compréhension orale · Le télétravail', goal: 'Suivre un échange d’opinions et identifier une concession.',
      explanation: ['Écoutez les arguments pour et contre, puis repérez la condition proposée.'],
      dialogue: [['Nadia', 'Le télétravail réduit les trajets et permet de mieux organiser sa journée.'], ['Luc', 'C’est vrai, toutefois on peut se sentir isolé.'], ['Nadia', 'Je comprends. Une réunion d’équipe régulière pourrait aider.'], ['Luc', 'Oui, à condition que chacun puisse y participer.'], ['Nadia', 'On pourrait en prévoir une le mardi matin.'], ['Luc', 'Cela me semble raisonnable.']],
      questions: [
        ['Quel avantage Nadia mentionne-t-elle ?', ['La réduction des trajets.', 'Une augmentation automatique.', 'Des vacances plus longues.'], 'La réduction des trajets.', 'Nadia souligne que le télétravail réduit les trajets.'],
        ['Quelle difficulté Luc évoque-t-il ?', ['Le risque d’isolement.', 'Le coût des billets de train.', 'Le manque de bureaux.'], 'Le risque d’isolement.', 'Luc dit que l’on peut se sentir isolé.'],
        ['Quelle solution Nadia propose-t-elle ?', ['Une réunion d’équipe régulière.', 'La suppression des réunions.', 'Un déménagement.'], 'Une réunion d’équipe régulière.', 'Elle propose une réunion pour maintenir le lien.'],
        ['Quelle condition Luc pose-t-il ?', ['Que chacun puisse participer.', 'Que la réunion soit le soir.', 'Que personne ne prenne la parole.'], 'Que chacun puisse participer.', 'Luc accepte à condition que chacun puisse y participer.'],
      ],
    },
    {
      id: 'b1-billing-complaint', title: 'Compréhension orale · Contester une facture', goal: 'Repérer une erreur de facturation et le délai de remboursement.',
      explanation: ['Écoutez les montants comparés et la solution annoncée par le service client.'],
      dialogue: [['Cliente', 'La facture indique 89 euros, alors que mon contrat prévoit 69 euros.'], ['Conseiller', 'Je vérifie votre dossier. Vous avez raison, une option a été facturée deux fois.'], ['Cliente', 'Pouvez-vous corriger la facture ?'], ['Conseiller', 'Oui, je lance le remboursement de 20 euros.'], ['Cliente', 'Quand apparaîtra-t-il sur mon compte ?'], ['Conseiller', 'Sous cinq jours ouvrés.']],
      questions: [
        ['Quel montant apparaît sur la facture ?', ['89 euros.', '69 euros.', '20 euros.'], '89 euros.', 'La cliente lit un montant de 89 euros sur la facture.'],
        ['Quel montant son contrat prévoit-il ?', ['69 euros.', '89 euros.', '59 euros.'], '69 euros.', 'Elle compare la facture au tarif prévu de 69 euros.'],
        ['Quelle est la cause de l’erreur ?', ['Une option a été facturée deux fois.', 'Le contrat a expiré.', 'La cliente a changé d’adresse.'], 'Une option a été facturée deux fois.', 'Le conseiller repère une double facturation.'],
        ['Sous quel délai le remboursement arrivera-t-il ?', ['Cinq jours ouvrés.', 'Deux semaines.', 'Vingt jours calendaires.'], 'Cinq jours ouvrés.', 'Le conseiller annonce un délai de cinq jours ouvrés.'],
      ],
    },
    {
      id: 'b1-volunteering', title: 'Compréhension orale · Organiser une action bénévole', goal: 'Comprendre la répartition des rôles et le matériel nécessaire.',
      explanation: ['Repérez le lieu, l’horaire de rendez-vous et les responsabilités de chacun.'],
      dialogue: [['Mina', 'Pour le nettoyage du parc, on se retrouve samedi à neuf heures.'], ['Thomas', 'Je peux apporter des gants et des sacs.'], ['Mina', 'Parfait. Je contacte la mairie pour les pinces.'], ['Thomas', 'Combien de personnes sont inscrites ?'], ['Mina', 'Dix-huit, dont six enfants. On finira vers midi.'], ['Thomas', 'Je préparerai aussi de l’eau pour tout le monde.']],
      questions: [
        ['Où se déroule l’action ?', ['Dans le parc.', 'À la mairie.', 'À la gare.'], 'Dans le parc.', 'Le groupe organise un nettoyage du parc.'],
        ['À quelle heure se retrouvent-ils ?', ['À neuf heures.', 'À midi.', 'À dix-huit heures.'], 'À neuf heures.', 'Mina propose un rendez-vous à neuf heures.'],
        ['Que Thomas apporte-t-il ?', ['Des gants, des sacs et de l’eau.', 'Des pinces de la mairie.', 'Des boissons chaudes uniquement.'], 'Des gants, des sacs et de l’eau.', 'Il propose gants, sacs et eau.'],
        ['Combien de personnes sont inscrites ?', ['Dix-huit.', 'Six.', 'Vingt-huit.'], 'Dix-huit.', 'Mina compte dix-huit participants, dont six enfants.'],
      ],
    },
    {
      id: 'b1-city-transport', title: 'Compréhension orale · Réaménager la ville', goal: 'Suivre des propositions et une réserve dans un débat local.',
      explanation: ['Identifiez le changement proposé, l’objection et la solution de compromis.'],
      dialogue: [['Élue', 'Nous proposons une piste cyclable sur l’avenue centrale.'], ['Habitant', 'Je suis favorable au projet, mais la livraison des commerces m’inquiète.'], ['Élue', 'Les livraisons pourraient se faire avant dix heures.'], ['Habitant', 'Cela réglerait une partie du problème. Il faut aussi consulter les commerçants.'], ['Élue', 'Nous organiserons une réunion le mois prochain.'], ['Habitant', 'Dans ce cas, je soutiendrai l’essai.']],
      questions: [
        ['Quel aménagement est proposé ?', ['Une piste cyclable.', 'Un parking souterrain.', 'Une nouvelle gare.'], 'Une piste cyclable.', 'L’élue propose une piste cyclable sur l’avenue.'],
        ['Quelle inquiétude l’habitant exprime-t-il ?', ['Les livraisons aux commerces.', 'Le bruit des trains.', 'Le prix des vélos.'], 'Les livraisons aux commerces.', 'Il craint que les livraisons soient compliquées.'],
        ['Quelle mesure de compromis est évoquée ?', ['Livrer avant dix heures.', 'Fermer les commerces.', 'Interdire les vélos.'], 'Livrer avant dix heures.', 'L’élue propose de déplacer les livraisons avant 10 heures.'],
        ['Que souhaite encore l’habitant ?', ['Consulter les commerçants.', 'Annuler toutes les réunions.', 'Supprimer les livraisons.'], 'Consulter les commerçants.', 'Il demande aussi une consultation des commerçants.'],
      ],
    },
    {
      id: 'b1-cultural-event', title: 'Compréhension orale · Préparer une rencontre littéraire', goal: 'Repérer le programme, les horaires et les tâches de l’équipe.',
      explanation: ['Écoutez le déroulement de l’événement et les responsabilités de chaque personne.'],
      dialogue: [['Émilie', 'L’autrice arrivera à la médiathèque à dix-huit heures.'], ['Karim', 'La discussion commencera à dix-huit heures trente ?'], ['Émilie', 'Oui, puis il y aura une séance de dédicaces à dix-neuf heures quinze.'], ['Karim', 'Je m’occupe de l’accueil et des inscriptions.'], ['Émilie', 'Parfait. Je vérifierai le micro et les chaises.'], ['Karim', 'Combien de places avons-nous ?'], ['Émilie', 'Quarante, mais les inscriptions sont déjà presque complètes.']],
      questions: [
        ['À quelle heure l’autrice arrive-t-elle ?', ['À dix-huit heures.', 'À dix-huit heures trente.', 'À dix-neuf heures quinze.'], 'À dix-huit heures.', 'Émilie donne une arrivée à dix-huit heures.'],
        ['Quand commence la discussion ?', ['À dix-huit heures trente.', 'À dix-huit heures.', 'À dix-neuf heures quinze.'], 'À dix-huit heures trente.', 'Karim confirme que la discussion commence à 18 h 30.'],
        ['De quoi Karim s’occupe-t-il ?', ['De l’accueil et des inscriptions.', 'Du micro et des chaises.', 'De la séance de dédicaces.'], 'De l’accueil et des inscriptions.', 'Karim prend en charge l’accueil et les inscriptions.'],
        ['Combien de places la salle offre-t-elle ?', ['Quarante.', 'Trente.', 'Cinquante.'], 'Quarante.', 'Émilie indique qu’il y a quarante places.'],
      ],
    },
    {
      id: 'b1-travel-disruption', title: 'Compréhension orale · Une correspondance manquée', goal: 'Comprendre les conséquences d’une perturbation et demander un justificatif.',
      explanation: ['Écoutez le retard, la solution de remplacement et le document que le voyageur demande.'],
      dialogue: [['Voyageuse', 'Mon train a été retardé et j’ai manqué la correspondance pour Nantes.'], ['Agent', 'Je peux vous placer sur le prochain départ à 17 h 40.'], ['Voyageuse', 'Le billet reste valable ?'], ['Agent', 'Oui, sans supplément. Voici aussi une attestation de retard.'], ['Voyageuse', 'Merci, mon employeur me la demande.'], ['Agent', 'Vous arriverez à Nantes vers 20 h 10.']],
      questions: [
        ['Pourquoi la voyageuse a-t-elle manqué sa correspondance ?', ['Son train a été retardé.', 'Elle a oublié son billet.', 'La gare a fermé.'], 'Son train a été retardé.', 'Elle relie la correspondance manquée au retard de son train.'],
        ['À quelle heure part le prochain train ?', ['À 17 h 40.', 'À 20 h 10.', 'À 17 h 04.'], 'À 17 h 40.', 'L’agent propose le départ de 17 h 40.'],
        ['Doit-elle payer un supplément ?', ['Non.', 'Oui, vingt euros.', 'Seulement si elle demande une attestation.'], 'Non.', 'L’agent confirme que le billet reste valable sans supplément.'],
        ['Pourquoi demande-t-elle une attestation ?', ['Son employeur la demande.', 'Elle veut changer de destination.', 'Elle a perdu son passeport.'], 'Son employeur la demande.', 'Elle explique que son employeur a besoin du justificatif.'],
      ],
    },
    {
      id: 'b1-medical-appointment', title: 'Compréhension orale · Prendre rendez-vous', goal: 'Comprendre les disponibilités et les consignes avant un rendez-vous.',
      explanation: ['Écoutez les créneaux proposés et les documents à apporter.'],
      dialogue: [['Secrétaire', 'Le docteur peut vous recevoir jeudi à 11 h ou vendredi à 15 h 30.'], ['Patient', 'Vendredi après-midi m’arrange mieux.'], ['Secrétaire', 'Très bien, je vous inscris à 15 h 30.'], ['Patient', 'Dois-je apporter mes résultats d’analyse ?'], ['Secrétaire', 'Oui, ainsi que votre carte d’assurance.'], ['Patient', 'Je serai là un peu en avance.']],
      questions: [
        ['Quels créneaux la secrétaire propose-t-elle ?', ['Jeudi à 11 h ou vendredi à 15 h 30.', 'Mardi à 10 h ou mercredi à midi.', 'Vendredi à 11 h uniquement.'], 'Jeudi à 11 h ou vendredi à 15 h 30.', 'Ce sont les deux disponibilités annoncées.'],
        ['Quel rendez-vous le patient choisit-il ?', ['Vendredi à 15 h 30.', 'Jeudi à 11 h.', 'Vendredi à 11 h.'], 'Vendredi à 15 h 30.', 'Le patient préfère le vendredi après-midi.'],
        ['Que doit-il apporter ?', ['Ses résultats et sa carte d’assurance.', 'Son passeport et un billet.', 'Une ordonnance uniquement.'], 'Ses résultats et sa carte d’assurance.', 'La secrétaire demande les résultats et la carte d’assurance.'],
        ['Pourquoi sera-t-il en avance ?', ['Pour arriver avant l’heure du rendez-vous.', 'Pour rencontrer le docteur jeudi.', 'Pour modifier les résultats.'], 'Pour arriver avant l’heure du rendez-vous.', 'Il dit qu’il arrivera un peu en avance.'],
      ],
    },
    {
      id: 'b1-study-plans', title: 'Compréhension orale · Choisir une formation', goal: 'Comparer deux formations selon le programme et les contraintes horaires.',
      explanation: ['Écoutez les critères de choix et la raison de la décision finale.'],
      dialogue: [['Lou', 'J’hésite entre la formation du soir et celle du samedi.'], ['Marc', 'Celle du soir dure six mois, mais les cours finissent à vingt heures.'], ['Lou', 'Je travaille tard le mardi. Le samedi, c’est toute la journée ?'], ['Marc', 'Oui, mais le programme est plus intensif et se termine en trois mois.'], ['Lou', 'Je vais choisir le samedi pour finir plus vite.'], ['Marc', 'Tu peux t’inscrire avant la fin du mois.']],
      questions: [
        ['Combien de temps dure la formation du soir ?', ['Six mois.', 'Trois mois.', 'Un an.'], 'Six mois.', 'Marc indique une durée de six mois.'],
        ['Quel est l’inconvénient du cours du soir pour Lou ?', ['Il finit à vingt heures et elle travaille tard.', 'Il a lieu le samedi.', 'Il est trop court.'], 'Il finit à vingt heures et elle travaille tard.', 'Lou explique qu’elle travaille tard le mardi.'],
        ['Combien de temps dure la formation du samedi ?', ['Trois mois.', 'Six mois.', 'Deux semaines.'], 'Trois mois.', 'Le programme intensif se termine en trois mois.'],
        ['Pourquoi Lou choisit-elle le samedi ?', ['Pour terminer plus vite.', 'Parce qu’elle ne travaille jamais.', 'Parce que le programme est moins intensif.'], 'Pour terminer plus vite.', 'Elle dit choisir le samedi pour finir plus vite.'],
      ],
    },
    {
      id: 'b1-environment-debate', title: 'Compréhension orale · Réduire les déchets', goal: 'Suivre des propositions concrètes et une réserve sur leur mise en œuvre.',
      explanation: ['Repérez les mesures proposées et la difficulté signalée par l’interlocuteur.'],
      dialogue: [['Présidente', 'Nous pourrions supprimer les gobelets jetables au bureau.'], ['Collègue', 'L’idée me plaît, à condition que chacun ait accès à une tasse.'], ['Présidente', 'On peut installer un lave-vaisselle dans la cuisine.'], ['Collègue', 'Ce serait utile, mais il faudra organiser son entretien.'], ['Présidente', 'Je demanderai un devis et je présenterai le coût vendredi.'], ['Collègue', 'D’accord, nous déciderons après avoir comparé les options.']],
      questions: [
        ['Quelle mesure est proposée ?', ['Supprimer les gobelets jetables.', 'Fermer la cuisine.', 'Remplacer les tasses par des bouteilles.'], 'Supprimer les gobelets jetables.', 'La présidente propose de supprimer les gobelets jetables.'],
        ['Quelle condition le collègue pose-t-il ?', ['Que chacun ait une tasse.', 'Que le bureau déménage.', 'Que les réunions soient annulées.'], 'Que chacun ait une tasse.', 'Il accepte à condition que chacun ait accès à une tasse.'],
        ['Quel équipement la présidente propose-t-elle ?', ['Un lave-vaisselle.', 'Un réfrigérateur extérieur.', 'Une machine à café.'], 'Un lave-vaisselle.', 'Elle propose d’installer un lave-vaisselle dans la cuisine.'],
        ['Que fera la présidente avant la décision ?', ['Demander un devis et présenter le coût.', 'Acheter immédiatement l’appareil.', 'Supprimer toutes les tasses.'], 'Demander un devis et présenter le coût.', 'Elle veut obtenir un devis avant de comparer les options.'],
      ],
    },
  ],
};

for (const [bookId, lessons] of Object.entries(practiceLessons)) {
  const course = [...window.eduardingoCourses].reverse().find((item) => item.bookId === bookId);
  if (!course) throw new Error(`Le cours ${bookId} est introuvable pour les leçons complémentaires.`);
  course.lessons.push(...lessons);
}

for (const [bookId, definitions] of Object.entries(listeningLessons)) {
  const course = [...window.eduardingoCourses].reverse().find((item) => item.bookId === bookId);
  if (!course) throw new Error(`Le cours ${bookId} est introuvable pour les dialogues audio.`);
  course.lessons.push(...definitions.map((lesson) => extraLesson(
    bookId,
    lesson.id,
    lesson.title,
    lesson.goal,
    lesson.explanation,
    lesson.questions,
    lesson.dialogue,
  )));
}
