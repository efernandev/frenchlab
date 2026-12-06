window.eduardingoCourses = window.eduardingoCourses || [];

const expansionQuestion = (prompt, choices, answer, explanation) => ({
  type: 'choice',
  prompt,
  choices,
  answer,
  explanation,
});

function appendExpansionLessons(bookId, definitions) {
  const course = [...window.eduardingoCourses].reverse().find((item) => item.bookId === bookId);
  if (!course) throw new Error(`Le cours ${bookId} est introuvable pour son extension.`);
  course.lessons.push(...definitions.map((lesson) => ({
    id: `expansion-${bookId}-${lesson.id}`,
    title: lesson.title,
    goal: lesson.goal,
    explanation: lesson.explanation,
    questions: lesson.questions,
    isSupplementary: true,
  })));
}

function appendListeningLessons(bookId, definitions) {
  const course = [...window.eduardingoCourses].reverse().find((item) => item.bookId === bookId);
  if (!course) throw new Error(`Le cours ${bookId} est introuvable pour les dialogues.`);
  course.lessons.push(...definitions.map((lesson) => ({
    id: `listening-${bookId}-${lesson.id}`,
    title: `Compréhension orale · ${lesson.title}`,
    goal: lesson.goal,
    explanation: lesson.explanation,
    dialogue: lesson.dialogue.map(([speaker, text]) => ({ speaker, text })),
    questions: lesson.questions,
    isSupplementary: true,
  })));
}

const Q = expansionQuestion;

appendExpansionLessons('a1-communication', [
  { id: 'introduce-yourself', title: 'Pratique extra · Se présenter', goal: 'Donner quelques informations personnelles dans un premier échange.', explanation: ['Pour se présenter, on donne son prénom, son origine et son lieu d’habitation.', '« Je m’appelle… », « Je viens de… » et « J’habite à… » sont des structures simples et fréquentes.'], questions: [
    Q('Comment dire son prénom ?', ['Je m’appelle Nadia.', 'J’habite Nadia.', 'Je viens Nadia.'], 'Je m’appelle Nadia.', '« Je m’appelle » sert à donner son prénom.'),
    Q('Complétez : Je viens ___ Belgique.', ['de', 'à', 'en la'], 'de', 'On dit « venir de Belgique » pour indiquer son origine.'),
    Q('Quelle phrase indique un lieu de résidence ?', ['J’habite à Lyon.', 'Je m’appelle Lyon.', 'Je viens habiter hier.'], 'J’habite à Lyon.', '« J’habite à » indique la ville où l’on vit.'),
    Q('Quelle question demande le prénom ?', ['Comment tu t’appelles ?', 'Où tu habites ?', 'Quel âge a la ville ?'], 'Comment tu t’appelles ?', 'Cette question demande le prénom ou le nom.'),
  ]},
  { id: 'family-introductions', title: 'Pratique extra · Présenter sa famille', goal: 'Nommer quelques membres de la famille et décrire une relation simple.', explanation: ['On peut présenter une personne avec « voici » et préciser la relation : mon frère, ma sœur, mes parents.', 'Mon et ma s’accordent avec le nom ; mes s’emploie au pluriel.'], questions: [
    Q('« La fille de mes parents » est…', ['ma sœur.', 'mon oncle.', 'ma grand-mère.'], 'ma sœur.', 'La sœur est la fille de ses parents.'),
    Q('Complétez : ___ frère s’appelle Paul.', ['Mon', 'Ma', 'Mes'], 'Mon', 'Frère est masculin singulier : on dit « mon frère ».'),
    Q('Comment présenter une personne près de soi ?', ['Voici mon père.', 'Il y a mon père hier.', 'Je suis père ici.'], 'Voici mon père.', '« Voici » sert à présenter une personne ou une chose.'),
    Q('Quel mot désigne les parents et les enfants ?', ['La famille.', 'La gare.', 'La classe.'], 'La famille.', 'La famille regroupe des personnes liées par parenté.'),
  ]},
  { id: 'classroom-exchange', title: 'Pratique extra · En classe', goal: 'Comprendre des consignes et demander de répéter.', explanation: ['Les consignes fréquentes sont « écoutez », « lisez », « répétez » et « écrivez ».', 'Si une consigne n’est pas claire, on peut demander poliment de la répéter.'], questions: [
    Q('Que faut-il faire quand on entend « ouvrez le livre » ?', ['Ouvrir le livre.', 'Fermer la porte.', 'Écrire son prénom.'], 'Ouvrir le livre.', '« Ouvrir » demande de mettre le livre en position ouverte.'),
    Q('Quel verbe signifie dire encore une fois ?', ['Répéter.', 'Écouter.', 'Dessiner.'], 'Répéter.', 'Répéter signifie dire ou faire une nouvelle fois.'),
    Q('Quelle question demande de répéter une consigne ?', ['Vous pouvez répéter, s’il vous plaît ?', 'Vous habitez où ?', 'Vous avez quel âge ?'], 'Vous pouvez répéter, s’il vous plaît ?', 'Cette formule demande poliment de répéter.'),
    Q('Complétez : ___ la phrase dans votre cahier.', ['Écrivez', 'Écoutez', 'Ouvrez'], 'Écrivez', 'On écrit une phrase dans un cahier.'),
  ]},
  { id: 'time-and-schedule', title: 'Pratique extra · L’heure et les horaires', goal: 'Comprendre une heure et organiser un rendez-vous simple.', explanation: ['Pour indiquer l’heure, on dit « Il est huit heures » ou « à huit heures » pour un rendez-vous.', 'Midi désigne 12 h et minuit 0 h.'], questions: [
    Q('Un rendez-vous « à neuf heures » commence…', ['à 9 h.', 'à 12 h.', 'à 21 h uniquement.'], 'à 9 h.', '« À neuf heures » indique l’heure du rendez-vous.'),
    Q('Comment dit-on 12 h ?', ['Midi.', 'Minuit.', 'Une heure.'], 'Midi.', 'Midi correspond à douze heures.'),
    Q('Complétez : Le cours commence ___ huit heures.', ['à', 'de', 'dans'], 'à', 'On emploie « à » devant l’heure précise d’un événement.'),
    Q('Quelle question demande l’heure actuelle ?', ['Quelle heure est-il ?', 'Quel jour habites-tu ?', 'Combien tu t’appelles ?'], 'Quelle heure est-il ?', 'Cette question demande l’heure.'),
  ]},
  { id: 'likes-and-hobbies', title: 'Pratique extra · Les goûts et les loisirs', goal: 'Dire ce qu’on aime faire pendant son temps libre.', explanation: ['Aimer peut être suivi d’un nom ou d’un infinitif : « J’aime la musique », « J’aime lire ».', 'Pour exprimer une préférence plus forte, on peut dire « préférer ».'], questions: [
    Q('Quelle phrase exprime un loisir apprécié ?', ['J’aime écouter de la musique.', 'Je suis écouter musique.', 'J’habite musique.'], 'J’aime écouter de la musique.', 'Après « aimer », on peut employer un infinitif.'),
    Q('Complétez : Elle aime ___ au tennis.', ['jouer', 'joue', 'jouant hier'], 'jouer', 'Aimer est suivi de l’infinitif « jouer ».'),
    Q('Quel loisir se pratique avec un livre ?', ['Lire.', 'Nager.', 'Cuisiner.'], 'Lire.', 'Lire est une activité de loisir avec un livre.'),
    Q('Que signifie « Je préfère le vélo » ?', ['J’aime mieux le vélo.', 'Je déteste tous les vélos.', 'Je répare le vélo.'], 'J’aime mieux le vélo.', 'Préférer exprime un choix entre plusieurs possibilités.'),
  ]},
  { id: 'make-plans', title: 'Pratique extra · Proposer une sortie', goal: 'Faire une proposition et accepter ou refuser simplement.', explanation: ['On propose une activité avec « On va… ? » ou « Tu veux… ? ».', 'Pour accepter : « bonne idée », « avec plaisir ». Pour refuser poliment : « désolé, je ne peux pas ».'], questions: [
    Q('Quelle phrase propose une activité ?', ['On va au cinéma ?', 'Tu es au cinéma hier.', 'Le cinéma a vingt ans.'], 'On va au cinéma ?', 'La question « On va… ? » propose une sortie.'),
    Q('Quelle réponse accepte une invitation ?', ['Avec plaisir !', 'Je ne peux pas.', 'Je ne sais pas qui tu es.'], 'Avec plaisir !', '« Avec plaisir » exprime une acceptation enthousiaste.'),
    Q('Comment refuser poliment ?', ['Désolé, je ne peux pas ce soir.', 'Non, jamais, laisse-moi.', 'Je refuse toi.'], 'Désolé, je ne peux pas ce soir.', 'La formule s’excuse et précise la contrainte.'),
    Q('Complétez : Tu veux ___ un film ?', ['regarder', 'regardes', 'regardé demain'], 'regarder', '« Vouloir » est suivi d’un infinitif.'),
  ]},
  { id: 'at-the-market', title: 'Pratique extra · Acheter au marché', goal: 'Demander un prix et choisir une quantité de produits.', explanation: ['Au marché, on demande « Combien coûtent… ? » ou « Je voudrais… ».', 'Les quantités simples comprennent un kilo, une livre, une bouteille et une pièce.'], questions: [
    Q('Quelle question demande le prix de plusieurs pommes ?', ['Combien coûtent les pommes ?', 'Où coûtent les pommes ?', 'Qui coûte les pommes ?'], 'Combien coûtent les pommes ?', '« Combien coûtent… ? » demande le prix de plusieurs produits.'),
    Q('Complétez : Je voudrais ___ kilo de tomates.', ['un', 'une', 'des'], 'un', 'On dit « un kilo » ; kilo est masculin.'),
    Q('Que signifie « une bouteille d’eau » ?', ['Un récipient contenant de l’eau.', 'Une tranche d’eau.', 'Un billet pour l’eau.'], 'Un récipient contenant de l’eau.', 'Une bouteille est un contenant pour une boisson.'),
    Q('Quelle formule convient pour demander un produit ?', ['Je voudrais des poires, s’il vous plaît.', 'Donne poires vite.', 'Je suis poires.'], 'Je voudrais des poires, s’il vous plaît.', 'La formule est polie et précise le produit demandé.'),
  ]},
  { id: 'simple-phone-call', title: 'Pratique extra · Au téléphone', goal: 'Décrocher, demander une personne et prendre congé.', explanation: ['Au téléphone, on peut dire « Allô ? », « C’est de la part de qui ? » ou « Ne quittez pas ».', 'Pour terminer, on dit au revoir ou à bientôt.'], questions: [
    Q('Quelle formule ouvre souvent un appel ?', ['Allô ?', 'À demain hier.', 'Bon appétit.'], 'Allô ?', '« Allô ? » est une formule courante pour répondre au téléphone.'),
    Q('Que signifie « Ne quittez pas » au téléphone ?', ['Restez en ligne.', 'Sortez de la maison.', 'Raccrochez immédiatement.'], 'Restez en ligne.', 'On demande à la personne d’attendre sans raccrocher.'),
    Q('Comment demander poliment la personne qui appelle ?', ['C’est de la part de qui ?', 'Tu prends quoi ?', 'Quel âge fait le téléphone ?'], 'C’est de la part de qui ?', 'La formule demande l’identité de l’appelant.'),
    Q('Quelle formule termine un appel ?', ['Au revoir, bonne journée.', 'Je m’appelle téléphone.', 'À gauche, s’il vous plaît.'], 'Au revoir, bonne journée.', 'C’est une formule naturelle pour terminer un échange.'),
  ]},
]);

appendExpansionLessons('a1-grammar', [
  { id: 'etre-avoir', title: 'Pratique extra · Être et avoir', goal: 'Choisir être ou avoir dans des phrases simples.', explanation: ['Être présente une identité ou un état ; avoir exprime notamment la possession et l’âge.', 'Les formes essentielles sont je suis / j’ai, tu es / tu as, il est / il a.'], questions: [
    Q('Complétez : Nous ___ français.', ['sommes', 'avons', 'êtes'], 'sommes', 'Être présente ici une identité : « nous sommes ».'),
    Q('Complétez : Tu ___ deux sœurs.', ['as', 'es', 'a'], 'as', 'Avoir exprime le nombre de sœurs que possède la personne.'),
    Q('Pour dire son âge, on utilise…', ['avoir.', 'être.', 'faire.'], 'avoir.', 'En français, on dit « avoir 20 ans ».'),
    Q('Complétez : Elles ___ à la maison.', ['sont', 'ont', 'sommes'], 'sont', 'Être indique ici où elles se trouvent.'),
  ]},
  { id: 'articles', title: 'Pratique extra · Articles définis et indéfinis', goal: 'Distinguer un, une, des et le, la, les.', explanation: ['Un, une et des présentent souvent un élément nouveau ; le, la et les désignent quelque chose de connu ou de précis.', 'L’article s’accorde avec le genre et le nombre du nom.'], questions: [
    Q('Complétez : J’achète ___ pomme.', ['une', 'un', 'des'], 'une', 'Pomme est un nom féminin singulier.'),
    Q('Complétez : Il cherche ___ clés.', ['des', 'un', 'la'], 'des', 'Clés est pluriel ; l’article indéfini est « des ».'),
    Q('On parle d’un livre déjà identifié : ___ livre est sur la table.', ['Le', 'Une', 'Des'], 'Le', 'Le livre est précis et connu dans la situation.'),
    Q('Complétez : ___ école est près d’ici.', ['L’', 'Le', 'Les'], 'L’', 'Devant la voyelle de « école », l’article se contracte en « l’ ».'),
  ]},
  { id: 'adjective-agreement', title: 'Pratique extra · L’accord des adjectifs', goal: 'Accorder les adjectifs fréquents au féminin et au pluriel.', explanation: ['L’adjectif s’accorde généralement avec le nom qu’il décrit.', 'On ajoute souvent e au féminin et s au pluriel : petit, petite, petits, petites.'], questions: [
    Q('Une maison ___ (grand).', ['grande', 'grands', 'grand'], 'grande', 'Maison est féminin singulier : « grande ».'),
    Q('Des garçons ___ (sportif).', ['sportifs', 'sportive', 'sportif'], 'sportifs', 'Garçons est masculin pluriel ; on ajoute s.'),
    Q('Des filles ___ (heureux).', ['heureuses', 'heureux', 'heureuse'], 'heureuses', 'Heureux devient heureuses au féminin pluriel.'),
    Q('Une voiture ___ (rouge).', ['rouge', 'rouges', 'roux'], 'rouge', 'Rouge garde la même forme au féminin singulier.'),
  ]},
  { id: 'plural-nouns', title: 'Pratique extra · Le pluriel des noms', goal: 'Former le pluriel régulier et reconnaître quelques formes fréquentes.', explanation: ['La plupart des noms prennent un s au pluriel, même si ce s ne se prononce pas.', 'Les noms en -eau prennent souvent x : un bateau, des bateaux.'], questions: [
    Q('Un ami → deux…', ['amis.', 'amies.', 'ami.'], 'amis.', 'Le nom régulier prend s au pluriel.'),
    Q('Un bateau → des…', ['bateaux.', 'bateaus.', 'bateau.'], 'bateaux.', 'Les noms en -eau prennent généralement x au pluriel.'),
    Q('Un journal → des…', ['journaux.', 'journals.', 'journal.'], 'journaux.', 'Journal fait partie des noms en -al qui deviennent -aux.'),
    Q('Complétez : trois ___ (livre).', ['livres', 'livre', 'livrés'], 'livres', 'On ajoute s au nom régulier « livre ».'),
  ]},
  { id: 'possessives', title: 'Pratique extra · Mon, ma, mes', goal: 'Choisir un adjectif possessif selon le nom possédé.', explanation: ['Mon, ma et mes indiquent un possesseur singulier ; leur forme s’accorde avec le nom qui suit.', 'Devant un nom féminin commençant par une voyelle, on emploie mon : mon amie.'], questions: [
    Q('___ sœur habite ici.', ['Ma', 'Mon', 'Mes'], 'Ma', 'Sœur est féminin singulier.'),
    Q('___ amis arrivent ce soir.', ['Mes', 'Mon', 'Ma'], 'Mes', 'Amis est pluriel : « mes ».'),
    Q('___ école est près du parc.', ['Mon', 'Ma', 'Mes'], 'Mon', 'Devant « école », féminin avec voyelle, on emploie « mon ».'),
    Q('___ père travaille à Lyon.', ['Mon', 'Ma', 'Mes'], 'Mon', 'Père est masculin singulier.'),
  ]},
  { id: 'present-er', title: 'Pratique extra · Les verbes en -er', goal: 'Conjuguer un verbe régulier en -er au présent.', explanation: ['Pour les verbes réguliers en -er, les terminaisons sont -e, -es, -e, -ons, -ez, -ent.', 'Au pluriel, la terminaison -ent ne se prononce généralement pas.'], questions: [
    Q('Je ___ français. (parler)', ['parle', 'parles', 'parlons'], 'parle', 'Avec je, parler prend la terminaison -e.'),
    Q('Vous ___ à Paris. (habiter)', ['habitez', 'habitent', 'habite'], 'habitez', 'Avec vous, la terminaison est -ez.'),
    Q('Ils ___ la télévision. (regarder)', ['regardent', 'regardez', 'regarde'], 'regardent', 'Avec ils, la terminaison écrite est -ent.'),
    Q('Nous ___ au restaurant. (manger)', ['mangeons', 'mangez', 'mangent'], 'mangeons', 'Avec nous, on écrit -ons ; un e conserve le son doux de g.'),
  ]},
  { id: 'prepositions-place', title: 'Pratique extra · Situer un objet', goal: 'Employer les prépositions spatiales les plus fréquentes.', explanation: ['Sur indique un contact au-dessus ; sous indique une position plus basse.', 'Dans, devant, derrière et à côté de précisent la position par rapport à un repère.'], questions: [
    Q('Le livre est ___ la table, en contact avec elle.', ['sur', 'sous', 'derrière'], 'sur', 'Sur indique que le livre repose sur la table.'),
    Q('Le chat dort ___ le lit.', ['sous', 'sur', 'entre'], 'sous', 'Sous indique une position plus basse, en dessous du lit.'),
    Q('La pharmacie est ___ la banque et la poste.', ['entre', 'dans', 'sur'], 'entre', 'Entre situe un lieu au milieu de deux repères.'),
    Q('Le jardin est ___ la maison, du côté de l’entrée.', ['devant', 'sous', 'dans'], 'devant', 'Devant indique la partie située face à l’entrée.'),
  ]},
  { id: 'cest-il-est', title: 'Pratique extra · C’est ou il est ?', goal: 'Présenter une personne ou identifier une chose.', explanation: ['C’est + déterminant + nom sert à identifier : « C’est un médecin ».', 'Il est / elle est + adjectif ou profession sans article : « Elle est médecin », « Il est gentil ».'], questions: [
    Q('___ un professeur très patient.', ['C’est', 'Il est un', 'Elle sont'], 'C’est', '« C’est » est suivi du groupe nominal « un professeur ».'),
    Q('Ma sœur ___ médecin.', ['est', 'c’est un', 'sont'], 'est', 'Après un sujet, la profession peut suivre « être » sans article.'),
    Q('Pour présenter une personne : ___ mon ami Paul.', ['C’est', 'Il sont', 'Elle est un'], 'C’est', '« C’est » présente et identifie une personne.'),
    Q('Paul ? ___ très sympathique.', ['Il est', 'C’est un', 'Ils sont'], 'Il est', 'Un adjectif suit directement « il est ».'),
  ]},
]);

appendExpansionLessons('a1-vocabulary', [
  { id: 'family', title: 'Pratique extra · Les liens de famille', goal: 'Nommer les membres proches et comprendre les liens de parenté.', explanation: ['Les parents sont le père et la mère ; les enfants peuvent être un fils ou une fille.', 'Un oncle est le frère du père ou de la mère ; une tante est leur sœur.'], questions: [
    Q('Le père de ma mère est…', ['mon grand-père.', 'mon cousin.', 'mon neveu.'], 'mon grand-père.', 'Le père d’un parent est un grand-père.'),
    Q('La sœur de mon père est…', ['ma tante.', 'ma nièce.', 'ma belle-mère.'], 'ma tante.', 'La sœur du père ou de la mère est une tante.'),
    Q('Le fils de ma sœur est…', ['mon neveu.', 'mon oncle.', 'mon grand-père.'], 'mon neveu.', 'Le fils de sa sœur est son neveu.'),
    Q('Deux enfants nés des mêmes parents sont…', ['frère et sœur.', 'voisins.', 'collègues.'], 'frère et sœur.', 'Frère et sœur désignent des enfants de mêmes parents.'),
  ]},
  { id: 'home-and-rooms', title: 'Pratique extra · La maison', goal: 'Nommer les pièces et les objets de la maison.', explanation: ['On dort dans une chambre, on prépare les repas dans la cuisine et on prend une douche dans la salle de bains.', 'Les meubles principaux comprennent une table, une chaise, un lit et une armoire.'], questions: [
    Q('Où prépare-t-on le repas ?', ['Dans la cuisine.', 'Dans la chambre.', 'Dans le garage.'], 'Dans la cuisine.', 'La cuisine est la pièce où l’on prépare généralement les repas.'),
    Q('Quel meuble sert à dormir ?', ['Un lit.', 'Une armoire.', 'Une chaise.'], 'Un lit.', 'On dort dans un lit.'),
    Q('Où range-t-on souvent les vêtements ?', ['Dans une armoire.', 'Dans un four.', 'Dans un lavabo.'], 'Dans une armoire.', 'Une armoire sert à ranger des vêtements ou des objets.'),
    Q('Quelle pièce contient souvent une douche ?', ['La salle de bains.', 'Le salon.', 'La cuisine.'], 'La salle de bains.', 'La douche se trouve habituellement dans la salle de bains.'),
  ]},
  { id: 'clothing', title: 'Pratique extra · Les vêtements', goal: 'Identifier des vêtements et choisir selon la météo.', explanation: ['On porte un manteau ou une écharpe quand il fait froid ; un short et un tee-shirt conviennent davantage quand il fait chaud.', 'Les chaussures se portent aux pieds et les gants aux mains.'], questions: [
    Q('Quel vêtement protège du froid ?', ['Un manteau.', 'Un maillot de bain.', 'Un short.'], 'Un manteau.', 'Un manteau aide à se protéger du froid.'),
    Q('Que porte-t-on aux pieds ?', ['Des chaussures.', 'Des gants.', 'Une écharpe.'], 'Des chaussures.', 'Les chaussures se portent aux pieds.'),
    Q('Quel vêtement met-on autour du cou ?', ['Une écharpe.', 'Une ceinture.', 'Une chaussette.'], 'Une écharpe.', 'L’écharpe se porte autour du cou.'),
    Q('Pour aller nager, on choisit…', ['un maillot de bain.', 'un manteau en laine.', 'des gants de jardin.'], 'un maillot de bain.', 'Le maillot de bain est prévu pour la baignade.'),
  ]},
  { id: 'weather', title: 'Pratique extra · La météo', goal: 'Comprendre et décrire le temps qu’il fait.', explanation: ['On dit « il fait beau », « il fait froid », « il y a du vent » ou « il pleut ».', 'La météo aide à choisir une activité et des vêtements adaptés.'], questions: [
    Q('Quel temps annonce « il pleut » ?', ['De la pluie.', 'Du soleil.', 'De la neige uniquement.'], 'De la pluie.', 'Pleuvoir signifie que de l’eau tombe du ciel.'),
    Q('Quand met-on un manteau chaud ?', ['Quand il fait froid.', 'Quand il fait très chaud.', 'Quand on nage.'], 'Quand il fait froid.', 'Un manteau chaud aide à se protéger du froid.'),
    Q('« Il y a du vent » signifie…', ['L’air se déplace fortement.', 'Le ciel est toujours sans nuages.', 'Il neige dans la maison.'], 'L’air se déplace fortement.', 'Le vent est un mouvement de l’air.'),
    Q('Quel temps est agréable pour un pique-nique ?', ['Il fait beau.', 'Il y a un orage violent.', 'Il pleut beaucoup.'], 'Il fait beau.', 'Le beau temps est généralement favorable à un pique-nique.'),
  ]},
  { id: 'city-services', title: 'Pratique extra · Les lieux en ville', goal: 'Associer les services aux lieux où l’on se rend.', explanation: ['On achète du pain à la boulangerie, des médicaments à la pharmacie et des timbres à la poste.', 'La mairie s’occupe de nombreux services de la ville.'], questions: [
    Q('Où achète-t-on des médicaments ?', ['À la pharmacie.', 'À la gare.', 'À la bibliothèque.'], 'À la pharmacie.', 'La pharmacie vend des médicaments et des produits de santé.'),
    Q('Où emprunte-t-on un livre ?', ['À la bibliothèque.', 'À la boulangerie.', 'À la poste.'], 'À la bibliothèque.', 'La bibliothèque permet généralement d’emprunter des livres.'),
    Q('Où achète-t-on du pain ?', ['À la boulangerie.', 'À la mairie.', 'À l’hôpital.'], 'À la boulangerie.', 'Le boulanger vend du pain.'),
    Q('Où envoie-t-on souvent un colis ?', ['À la poste.', 'Au cinéma.', 'Au stade.'], 'À la poste.', 'La poste propose des services d’envoi de courrier et de colis.'),
  ]},
  { id: 'transport', title: 'Pratique extra · Se déplacer en ville', goal: 'Nommer des moyens de transport et comprendre un trajet.', explanation: ['On prend le bus, le métro ou le tramway ; on peut aussi marcher ou faire du vélo.', 'Un arrêt est un lieu où le bus ou le tramway s’arrête pour prendre des voyageurs.'], questions: [
    Q('Quel transport circule souvent sous terre ?', ['Le métro.', 'Le bateau.', 'Le vélo.'], 'Le métro.', 'Le métro circule généralement dans des tunnels souterrains.'),
    Q('Où attend-on le bus ?', ['À l’arrêt de bus.', 'À la boulangerie.', 'Dans une chambre.'], 'À l’arrêt de bus.', 'Le bus prend les voyageurs à un arrêt.'),
    Q('Quel moyen de transport a deux roues et se pédale ?', ['Le vélo.', 'Le tramway.', 'Le train.'], 'Le vélo.', 'On fait avancer un vélo en pédalant.'),
    Q('Pour aller à pied, on va…', ['en marchant.', 'en nageant.', 'en conduisant un train.'], 'en marchant.', 'Aller à pied signifie marcher.'),
  ]},
  { id: 'body-and-feelings', title: 'Pratique extra · Le corps et les sensations', goal: 'Nommer quelques parties du corps et exprimer un état simple.', explanation: ['La tête, les yeux, les mains et les jambes sont des parties du corps.', 'Pour parler d’un état, on peut dire « je suis fatigué » ou « j’ai faim ».'], questions: [
    Q('Avec quelle partie du corps entend-on ?', ['Les oreilles.', 'Les genoux.', 'Les mains.'], 'Les oreilles.', 'Les oreilles servent à entendre les sons.'),
    Q('Que signifie « j’ai faim » ?', ['Je veux manger.', 'Je veux dormir.', 'J’ai froid aux pieds.'], 'Je veux manger.', 'Avoir faim signifie ressentir le besoin de manger.'),
    Q('Quelle partie plie au milieu de la jambe ?', ['Le genou.', 'Le coude.', 'Le doigt.'], 'Le genou.', 'Le genou est l’articulation de la jambe.'),
    Q('Après une longue journée, on peut dire…', ['Je suis fatigué.', 'Je suis une gare.', 'J’ai une chaise.'], 'Je suis fatigué.', 'Fatigué décrit un état après un effort ou une longue journée.'),
  ]},
  { id: 'calendar-seasons', title: 'Pratique extra · Les jours et les saisons', goal: 'Nommer les jours, les mois et les saisons.', explanation: ['La semaine comprend sept jours ; le week-end correspond généralement au samedi et au dimanche.', 'Les quatre saisons sont le printemps, l’été, l’automne et l’hiver.'], questions: [
    Q('Quel jour vient après mardi ?', ['Mercredi.', 'Lundi.', 'Vendredi.'], 'Mercredi.', 'Mercredi suit mardi dans la semaine.'),
    Q('Quels jours forment généralement le week-end ?', ['Samedi et dimanche.', 'Lundi et mardi.', 'Mercredi et jeudi.'], 'Samedi et dimanche.', 'Le week-end comprend habituellement samedi et dimanche.'),
    Q('Quelle saison vient après l’été ?', ['L’automne.', 'Le printemps.', 'L’hiver.'], 'L’automne.', 'L’automne vient après l’été.'),
    Q('En quelle saison fait-il généralement le plus froid ?', ['En hiver.', 'En été.', 'Au printemps.'], 'En hiver.', 'L’hiver est la saison la plus froide dans de nombreuses régions.'),
  ]},
]);

appendExpansionLessons('a2-communication', [
  { id: 'opinions', title: 'Pratique extra · Exprimer son opinion', goal: 'Donner un avis et réagir à celui d’une autre personne.', explanation: ['« À mon avis » introduit un point de vue ; « je suis d’accord » ou « je ne suis pas tout à fait d’accord » permet de réagir avec nuance.'], questions: [
    Q('Quelle formule introduit une opinion ?', ['À mon avis, le train est pratique.', 'À mon billet, le train est pratique.', 'À mon âge, le train est pratique.'], 'À mon avis, le train est pratique.', '« À mon avis » annonce le point de vue de la personne.'),
    Q('Comment exprimer un désaccord nuancé ?', ['Je ne suis pas tout à fait d’accord.', 'Tu as toujours tort.', 'Je suis d’accord avec personne.'], 'Je ne suis pas tout à fait d’accord.', 'La formule exprime un désaccord sans être agressive.'),
    Q('« Je partage ton avis » signifie…', ['Je pense la même chose.', 'Je n’ai pas entendu ton avis.', 'Je change de sujet.'], 'Je pense la même chose.', 'Partager un avis signifie être du même point de vue.'),
    Q('Quel connecteur ajoute un argument ?', ['De plus.', 'Malgré que hier.', 'Au revoir.'], 'De plus.', '« De plus » ajoute une information ou un argument.'),
  ]},
  { id: 'polite-complaint', title: 'Pratique extra · Signaler un problème', goal: 'Expliquer un problème de service et demander une solution.', explanation: ['Pour signaler un problème, décrivez le fait précisément puis formulez une demande polie.', '« Il y a eu une erreur » et « Pourriez-vous vérifier ? » conviennent à de nombreux échanges.'], questions: [
    Q('Quelle formule est la plus courtoise ?', ['Pourriez-vous vérifier ma réservation ?', 'Vérifie ça tout de suite !', 'Tu as tout raté.'], 'Pourriez-vous vérifier ma réservation ?', 'Le conditionnel rend la demande plus polie.'),
    Q('Que faut-il donner pour identifier une réservation ?', ['Le nom et la date.', 'La couleur du manteau.', 'Le menu de la semaine.'], 'Le nom et la date.', 'Ces informations permettent de retrouver le dossier.'),
    Q('Quelle phrase décrit un fait ?', ['La chambre n’a pas été nettoyée.', 'Vous êtes toujours mauvais.', 'Je n’aime pas votre couleur.'], 'La chambre n’a pas été nettoyée.', 'La phrase décrit concrètement le problème.'),
    Q('Quelle demande propose une solution claire ?', ['Pourriez-vous me donner une autre chambre ?', 'Je suis très en colère.', 'La chambre est à côté.'], 'Pourriez-vous me donner une autre chambre ?', 'La demande indique la solution souhaitée.'),
  ]},
  { id: 'telephone-message', title: 'Pratique extra · Laisser un message', goal: 'Transmettre une information essentielle lors d’un appel.', explanation: ['Un message téléphonique bref précise qui appelle, pourquoi et comment rappeler.', 'Les nombres et les noms propres doivent être énoncés clairement.'], questions: [
    Q('Quelle information donne-t-on d’abord ?', ['Son nom.', 'Le prix du déjeuner.', 'La météo de l’an prochain.'], 'Son nom.', 'Le destinataire doit savoir qui a appelé.'),
    Q('Quelle formule demande un rappel ?', ['Pourriez-vous me rappeler ?', 'Rappelez-vous hier ?', 'Vous rappelez mon nom ?'], 'Pourriez-vous me rappeler ?', 'La formule demande poliment un appel en retour.'),
    Q('Quel détail facilite le rappel ?', ['Son numéro de téléphone.', 'La couleur du bureau.', 'Le nom d’un film.'], 'Son numéro de téléphone.', 'Le numéro permet de recontacter la personne.'),
    Q('Un message efficace est généralement…', ['bref et précis.', 'très long et sans sujet.', 'composé uniquement de salutations.'], 'bref et précis.', 'Un message court facilite la transmission de l’information.'),
  ]},
  { id: 'make-reservation', title: 'Pratique extra · Réserver une table', goal: 'Demander une réservation et préciser les détails utiles.', explanation: ['Pour réserver, indiquez le jour, l’heure et le nombre de personnes.', '« Auriez-vous une table pour quatre personnes ? » est une demande polie.'], questions: [
    Q('Quelle information est nécessaire pour réserver ?', ['Le nombre de personnes.', 'La pointure des chaussures.', 'Le numéro de la rue précédente.'], 'Le nombre de personnes.', 'Le restaurant doit savoir combien de clients accueillir.'),
    Q('Quelle formule est polie ?', ['Auriez-vous une table pour deux ?', 'Donne-moi la meilleure table.', 'Je veux table, vite.'], 'Auriez-vous une table pour deux ?', 'Le conditionnel « auriez-vous » formule une demande polie.'),
    Q('Que signifie « complet » pour un restaurant ?', ['Il n’y a plus de place.', 'Le menu est gratuit.', 'Le restaurant vient d’ouvrir.'], 'Il n’y a plus de place.', 'Un établissement complet n’a plus de places disponibles.'),
    Q('Comment confirmer l’heure ?', ['La réservation est à 20 heures.', 'La réservation est très jolie.', 'La réservation mange demain.'], 'La réservation est à 20 heures.', 'La phrase confirme clairement le rendez-vous.'),
  ]},
  { id: 'describe-a-place', title: 'Pratique extra · Décrire un quartier', goal: 'Décrire les services et l’ambiance d’un lieu.', explanation: ['On décrit un quartier avec des lieux, des distances et des adjectifs : animé, calme, pratique ou bruyant.', 'Il y a permet de signaler la présence d’un service ou d’un équipement.'], questions: [
    Q('Quelle phrase signale un service disponible ?', ['Il y a une pharmacie près d’ici.', 'Le quartier a hier une pharmacie.', 'Pharmacie est jolie marcher.'], 'Il y a une pharmacie près d’ici.', '« Il y a » signale la présence d’un lieu.'),
    Q('Un quartier « animé » est généralement…', ['vivant et fréquenté.', 'complètement désert.', 'situé sous la mer.'], 'vivant et fréquenté.', 'Animé décrit un lieu où il y a de l’activité.'),
    Q('Quel adjectif décrit un lieu sans beaucoup de bruit ?', ['Calme.', 'Bondé.', 'Bruyant.'], 'Calme.', 'Calme signifie peu bruyant ou paisible.'),
    Q('Comment situer un commerce proche ?', ['À deux minutes à pied.', 'À deux minutes de sommeil.', 'À deux minutes de couleur.'], 'À deux minutes à pied.', 'Cette expression précise une courte distance de marche.'),
  ]},
  { id: 'compare-options', title: 'Pratique extra · Comparer des options', goal: 'Comparer des prix, des distances et des qualités.', explanation: ['Plus… que, moins… que et aussi… que servent à comparer.', 'Le superlatif le plus / la moins exprime un degré maximal dans un groupe.'], questions: [
    Q('Le train est ___ rapide que le bus.', ['plus', 'moins de', 'aussi de'], 'plus', '« Plus rapide que » compare deux moyens de transport.'),
    Q('Ce billet coûte 10 €, l’autre 15 €. Le premier est…', ['moins cher.', 'plus cher.', 'aussi cher.'], 'moins cher.', 'Dix euros est un prix inférieur à quinze euros.'),
    Q('Quelle phrase exprime une égalité ?', ['Cette rue est aussi longue que l’autre.', 'Cette rue est plus longue de l’autre.', 'Cette rue est moins longue à l’autre.'], 'Cette rue est aussi longue que l’autre.', '« Aussi… que » indique une qualité égale.'),
    Q('« Le moins compliqué » indique…', ['le degré inférieur dans un groupe.', 'le plus grand prix.', 'une durée exacte.'], 'le degré inférieur dans un groupe.', 'Le superlatif « le moins » exprime le degré le plus faible.'),
  ]},
  { id: 'describe-a-person', title: 'Pratique extra · Décrire une personne', goal: 'Décrire l’apparence, le caractère et les habitudes.', explanation: ['Pour décrire quelqu’un, on peut associer un trait physique, un adjectif de caractère et une habitude observable.', 'Évitez de confondre être (caractère) et porter (vêtement ou accessoire).'], questions: [
    Q('Quelle phrase décrit un trait de caractère ?', ['Elle est patiente.', 'Elle porte un manteau.', 'Elle mesure un mètre.'], 'Elle est patiente.', 'Patiente décrit le caractère de la personne.'),
    Q('Quelle phrase décrit un vêtement ?', ['Il porte des lunettes.', 'Il est généreux.', 'Il travaille le lundi.'], 'Il porte des lunettes.', 'Porter indique ici un accessoire.'),
    Q('Quel adjectif signifie « qui aide volontiers les autres » ?', ['Généreux.', 'Timide.', 'Lourd.'], 'Généreux.', 'Une personne généreuse aime donner ou aider.'),
    Q('Comment introduire une ressemblance ?', ['Elle ressemble à sa sœur.', 'Elle habite à sa sœur.', 'Elle porte sa sœur.'], 'Elle ressemble à sa sœur.', 'Ressembler à permet de comparer l’apparence ou le caractère.'),
  ]},
  { id: 'organize-a-day', title: 'Pratique extra · Organiser une journée', goal: 'Présenter un programme et gérer les changements d’horaire.', explanation: ['Un programme combine des heures, des activités et des connecteurs comme d’abord, ensuite et enfin.', 'En avance et en retard décrivent la différence entre l’heure prévue et l’heure réelle.'], questions: [
    Q('Quel connecteur introduit la dernière étape ?', ['Enfin.', 'D’abord.', 'Pendant que jamais.'], 'Enfin.', '« Enfin » annonce souvent la dernière étape.'),
    Q('Un rendez-vous à 10 h, arrivé à 10 h 15 : on est…', ['en retard.', 'en avance.', 'à l’heure.'], 'en retard.', 'Arriver après l’heure prévue signifie être en retard.'),
    Q('Arriver à 9 h 45 pour un rendez-vous à 10 h, c’est…', ['être en avance.', 'être en retard.', 'annuler le rendez-vous.'], 'être en avance.', 'La personne arrive avant l’heure convenue.'),
    Q('Quelle phrase propose un changement ?', ['On pourrait déplacer la réunion à demain.', 'La réunion est une fenêtre.', 'J’ai déplacé hier le calendrier demain.'], 'On pourrait déplacer la réunion à demain.', 'La formule propose poliment un nouvel horaire.'),
  ]},
]);

appendExpansionLessons('a2-grammar', [
  { id: 'direct-object-pronouns', title: 'Pratique extra · Les pronoms COD', goal: 'Remplacer un complément direct par le, la, les ou l’.', explanation: ['Le, la, les et l’ remplacent un complément direct et se placent devant le verbe conjugué.', 'Exemple : « Je prends le bus » → « Je le prends ».'], questions: [
    Q('Je regarde le film. → Je ___ regarde.', ['le', 'lui', 'y'], 'le', 'Le film est un complément direct masculin singulier.'),
    Q('Elle invite ses amies. → Elle ___ invite.', ['les', 'leur', 'en'], 'les', 'Ses amies est un complément direct pluriel.'),
    Q('Tu connais cette actrice ? Oui, je ___ connais.', ['la', 'lui', 'y'], 'la', 'Cette actrice est un complément direct féminin singulier.'),
    Q('Nous achetons les billets. → Nous ___ achetons.', ['les', 'leur', 'en'], 'les', 'Les billets est le complément direct pluriel.'),
  ]},
  { id: 'indirect-object-pronouns', title: 'Pratique extra · Les pronoms COI', goal: 'Employer lui et leur avec les verbes construits avec à.', explanation: ['Lui remplace à + une personne au singulier ; leur remplace à + plusieurs personnes.', 'Le pronom se place devant le verbe : « Je lui téléphone ».'], questions: [
    Q('Je téléphone à Paul. → Je ___ téléphone.', ['lui', 'le', 'y'], 'lui', 'Paul est une personne introduite par à.'),
    Q('Elle écrit à ses parents. → Elle ___ écrit.', ['leur', 'les', 'en'], 'leur', 'À ses parents est un complément indirect pluriel.'),
    Q('Nous répondons à la cliente. → Nous ___ répondons.', ['lui', 'la', 'y'], 'lui', 'À la cliente est un complément indirect singulier.'),
    Q('Tu parles à tes collègues ? Oui, je ___ parle.', ['leur', 'les', 'en'], 'leur', 'À tes collègues correspond au pronom leur.'),
  ]},
  { id: 'future-simple', title: 'Pratique extra · Le futur simple', goal: 'Parler d’un événement futur avec des verbes fréquents.', explanation: ['Le futur simple se forme souvent avec l’infinitif et les terminaisons -ai, -as, -a, -ons, -ez, -ont.', 'Quelques radicaux sont irréguliers : être → ser-, avoir → aur-, aller → ir-.'], questions: [
    Q('Demain, je ___ mes amis. (voir)', ['verrai', 'vois', 'voyais'], 'verrai', 'Voir a le radical irrégulier verr- au futur.'),
    Q('L’année prochaine, nous ___ à Lyon. (habiter)', ['habiterons', 'habitons hier', 'habitions'], 'habiterons', 'Avec nous, le futur simple se termine par -ons.'),
    Q('Elle ___ disponible demain. (être)', ['sera', 'est', 'serait hier'], 'sera', 'Le radical futur de être est ser-.'),
    Q('Vous ___ le résultat lundi. (avoir)', ['aurez', 'avez', 'aviez'], 'aurez', 'Le futur de avoir se forme sur aur-.'),
  ]},
  { id: 'reflexive-past', title: 'Pratique extra · Les verbes pronominaux au passé', goal: 'Former le passé composé de se lever et s’habiller.', explanation: ['Les verbes pronominaux se conjuguent avec être au passé composé.', 'Le participe passé s’accorde souvent avec le sujet lorsque le pronom est complément direct : « elles se sont levées ».'], questions: [
    Q('Elle ___ tôt ce matin. (se lever)', ['s’est levée', 'a levé', 'est lever'], 's’est levée', 'Se lever se conjugue avec être et s’accorde avec elle.'),
    Q('Ils ___ rapidement. (s’habiller)', ['se sont habillés', 'ont habillé', 's’est habillé'], 'se sont habillés', 'Avec ils, le participe passé prend la marque du pluriel.'),
    Q('Nous ___ à sept heures. (se réveiller)', ['nous sommes réveillés', 'avons réveillé', 'sommes réveiller'], 'nous sommes réveillés', 'Le passé composé de se réveiller utilise être.'),
    Q('À la forme négative : Elle ne ___ pas couchée tard.', ['s’est', 'a', 'est se'], 's’est', 'La négation encadre l’auxiliaire : ne s’est pas couchée.'),
  ]},
  { id: 'imperative', title: 'Pratique extra · L’impératif', goal: 'Donner une consigne ou un conseil bref.', explanation: ['L’impératif s’emploie pour donner un ordre, une consigne ou un conseil.', 'Les formes courantes sont tu, nous et vous, sans pronom sujet : « Écoute ! », « Prenez place ».'], questions: [
    Q('À un ami : ___ la porte, s’il te plaît. (fermer)', ['Ferme', 'Fermes', 'Fermez-vous'], 'Ferme', 'À l’impératif avec tu, le verbe en -er perd le s final.'),
    Q('À plusieurs personnes : ___ vos documents. (prendre)', ['Prenez', 'Prends', 'Prenons-vous'], 'Prenez', 'La forme vous de prendre à l’impératif est « prenez ».'),
    Q('Quelle phrase donne un conseil ?', ['Repose-toi un peu.', 'Tu reposes hier.', 'Tu es reposer.'], 'Repose-toi un peu.', 'L’impératif pronominal se forme avec le pronom après le verbe affirmatif.'),
    Q('À la forme négative, on dit…', ['Ne touchez pas à cette prise.', 'Touchez ne pas cette prise.', 'Pas touchez cette prise.'], 'Ne touchez pas à cette prise.', 'La négation ne… pas encadre le verbe à l’impératif.'),
  ]},
  { id: 'cause-and-consequence', title: 'Pratique extra · Exprimer la cause et la conséquence', goal: 'Relier un fait à sa cause ou à son résultat.', explanation: ['Parce que et puisque introduisent une cause ; donc et c’est pourquoi annoncent une conséquence.', 'Le connecteur doit correspondre au sens logique de la phrase.'], questions: [
    Q('Il pleut, ___ nous prenons un parapluie.', ['donc', 'parce que', 'malgré'], 'donc', 'Prendre un parapluie est la conséquence de la pluie.'),
    Q('Elle est absente ___ elle est malade.', ['parce qu’', 'donc', 'pourtant'], 'parce qu’', 'La maladie explique la cause de l’absence.'),
    Q('Il a raté le bus ; ___ il est arrivé en retard.', ['c’est pourquoi', 'bien que', 'd’abord'], 'c’est pourquoi', 'L’arrivée en retard est la conséquence du bus manqué.'),
    Q('Quelle phrase exprime une cause ?', ['Le match est annulé parce qu’il neige.', 'Il neige, donc le match est annulé.', 'Le match est annulé pourtant il neige.'], 'Le match est annulé parce qu’il neige.', 'La proposition introduite par parce que donne la cause.'),
  ]},
  { id: 'indefinite-pronouns', title: 'Pratique extra · Quelqu’un, personne, quelque chose', goal: 'Parler d’une personne ou d’une chose sans la nommer précisément.', explanation: ['Quelqu’un désigne une personne non précisée ; quelque chose désigne une chose.', 'Personne et rien s’emploient souvent avec ne dans une phrase négative.'], questions: [
    Q('On a sonné : il y a ___ à la porte.', ['quelqu’un', 'quelque chose', 'personne ne'], 'quelqu’un', 'On parle d’une personne non identifiée.'),
    Q('Tu veux ___ à boire ?', ['quelque chose', 'quelqu’un', 'personne'], 'quelque chose', 'À boire désigne ici une chose ou une boisson.'),
    Q('Je ne connais ___ dans cette ville.', ['personne', 'quelqu’un', 'quelque chose'], 'personne', 'Ne… personne signifie qu’aucune personne n’est connue.'),
    Q('Il n’y a ___ dans le réfrigérateur.', ['rien', 'quelqu’un', 'quelque chose'], 'rien', 'Ne… rien indique l’absence de toute chose.'),
  ]},
]);

appendExpansionLessons('a2-vocabulary', [
  { id: 'workplace', title: 'Pratique extra · Le monde du travail', goal: 'Parler d’un métier, d’une équipe et des tâches quotidiennes.', explanation: ['Un collègue travaille dans la même organisation ; un responsable coordonne une équipe.', 'Une tâche est une activité à réaliser dans le cadre du travail.'], questions: [
    Q('Qui coordonne généralement le travail d’une équipe ?', ['Un responsable.', 'Un client.', 'Un passager.'], 'Un responsable.', 'Le responsable organise et suit le travail de l’équipe.'),
    Q('Une personne qui travaille dans la même équipe est…', ['un collègue.', 'un locataire.', 'un commerçant.'], 'un collègue.', 'Un collègue est une personne avec qui l’on travaille.'),
    Q('Une tâche est…', ['une activité à réaliser.', 'un lieu de vacances.', 'un document d’identité.'], 'une activité à réaliser.', 'Une tâche est un travail précis à accomplir.'),
    Q('Où travaille un boulanger ?', ['Dans une boulangerie.', 'Dans un tribunal.', 'Dans un garage.'], 'Dans une boulangerie.', 'Le boulanger prépare et vend le pain.'),
  ]},
  { id: 'administration', title: 'Pratique extra · Les démarches administratives', goal: 'Comprendre un formulaire, un justificatif et une demande officielle.', explanation: ['Une démarche administrative peut nécessiter un formulaire et des justificatifs.', 'Une pièce d’identité permet de confirmer l’identité d’une personne.'], questions: [
    Q('Quel document confirme généralement l’identité ?', ['Une pièce d’identité.', 'Un menu.', 'Un billet de cinéma.'], 'Une pièce d’identité.', 'La pièce d’identité comporte des informations personnelles officielles.'),
    Q('Un justificatif de domicile prouve…', ['où l’on habite.', 'quel film on préfère.', 'combien coûte un repas.'], 'où l’on habite.', 'Le document sert à confirmer une adresse.'),
    Q('Que fait-on avec un formulaire ?', ['On le remplit.', 'On le cuisine.', 'On le conduit.'], 'On le remplit.', 'Remplir un formulaire consiste à y inscrire les informations demandées.'),
    Q('Une date limite est…', ['le dernier jour pour effectuer une action.', 'la date de naissance d’un voisin.', 'un jour férié chaque semaine.'], 'le dernier jour pour effectuer une action.', 'La date limite marque l’échéance à respecter.'),
  ]},
  { id: 'media', title: 'Pratique extra · Les médias et l’information', goal: 'Nommer des médias et distinguer un fait d’une opinion.', explanation: ['Un journal, une émission de radio et un site d’actualité diffusent des informations.', 'Un fait peut être vérifié ; une opinion exprime le point de vue d’une personne.'], questions: [
    Q('Quel média permet d’écouter des informations ?', ['La radio.', 'Le dictionnaire.', 'Le réfrigérateur.'], 'La radio.', 'La radio diffuse du contenu sonore.'),
    Q('Une opinion exprime…', ['un point de vue personnel.', 'toujours un chiffre vérifié.', 'un horaire de bus uniquement.'], 'un point de vue personnel.', 'Une opinion présente une interprétation ou une préférence.'),
    Q('Laquelle est un fait vérifiable ?', ['Le train part à 8 h 15.', 'Ce film est le meilleur.', 'La ville est trop calme.'], 'Le train part à 8 h 15.', 'L’horaire peut être vérifié auprès de la compagnie.'),
    Q('Un titre résume généralement…', ['le sujet principal d’un article.', 'la liste des courses.', 'le prix du billet.'], 'le sujet principal d’un article.', 'Le titre annonce le thème de l’article.'),
  ]},
  { id: 'nature', title: 'Pratique extra · La nature et le climat', goal: 'Décrire des paysages, des phénomènes météo et des gestes écologiques.', explanation: ['Une forêt, une rivière et une montagne sont des éléments naturels.', 'Économiser l’eau et trier les déchets sont des gestes qui réduisent certains impacts.'], questions: [
    Q('Quel élément naturel contient généralement des arbres ?', ['Une forêt.', 'Une gare.', 'Un bureau.'], 'Une forêt.', 'Une forêt est une grande zone couverte d’arbres.'),
    Q('Que signifie « économiser l’eau » ?', ['Éviter de la gaspiller.', 'La faire couler toute la journée.', 'La jeter dans la rue.'], 'Éviter de la gaspiller.', 'Économiser consiste à utiliser une ressource avec soin.'),
    Q('Un épisode de fortes pluies peut provoquer…', ['une inondation.', 'une sécheresse immédiate.', 'un embouteillage aérien.'], 'une inondation.', 'Une inondation peut suivre des pluies abondantes.'),
    Q('Quel geste aide à réduire les déchets ?', ['Réutiliser un sac.', 'Jeter chaque objet après usage.', 'Laisser les emballages au parc.'], 'Réutiliser un sac.', 'Réutiliser évite de produire un déchet supplémentaire.'),
  ]},
  { id: 'emotions', title: 'Pratique extra · Les émotions', goal: 'Nommer des émotions et expliquer une réaction.', explanation: ['Content, inquiet, déçu et soulagé décrivent des états émotionnels.', 'On peut expliquer une émotion avec « parce que » : « Je suis soulagée parce que tout va bien ».'], questions: [
    Q('Après une bonne nouvelle, on peut être…', ['soulagé.', 'furieux sans raison.', 'endormi par la pluie.'], 'soulagé.', 'Le soulagement apparaît quand une inquiétude disparaît.'),
    Q('« Elle est inquiète pour son examen » signifie qu’elle…', ['se fait du souci.', 'est certaine de dormir.', 'a déjà oublié l’examen.'], 'se fait du souci.', 'Inquiet signifie préoccupé ou préoccupée.'),
    Q('Quel adjectif exprime une déception ?', ['Déçu.', 'Ravi.', 'Curieux.'], 'Déçu.', 'Déçu décrit une attente qui n’a pas été satisfaite.'),
    Q('Complétez : Il est content ___ il a réussi.', ['parce qu’', 'pourtant', 'alors que'], 'parce qu’', 'La réussite explique la cause de sa joie.'),
  ]},
  { id: 'cooking', title: 'Pratique extra · Cuisiner et suivre une recette', goal: 'Comprendre des verbes d’action et des quantités de cuisine.', explanation: ['Une recette indique les ingrédients, les quantités et les étapes.', 'Mélanger, ajouter, couper et faire cuire sont des verbes fréquents en cuisine.'], questions: [
    Q('Que fait-on quand on mélange les ingrédients ?', ['On les combine.', 'On les congèle toujours.', 'On les vend au marché.'], 'On les combine.', 'Mélanger consiste à réunir plusieurs ingrédients.'),
    Q('Quel ustensile sert souvent à couper un légume ?', ['Un couteau.', 'Une assiette.', 'Une tasse.'], 'Un couteau.', 'Le couteau sert à couper les aliments.'),
    Q('Une recette demande 200 grammes de farine : c’est…', ['une quantité précise.', 'une heure de cuisson.', 'une température.'], 'une quantité précise.', 'Les grammes mesurent la quantité d’un ingrédient.'),
    Q('Après avoir préparé la pâte, on peut la…', ['faire cuire au four.', 'la conduire à la gare.', 'la lire à voix basse.'], 'faire cuire au four.', 'Une pâte peut être cuite au four selon la recette.'),
  ]},
  { id: 'shopping-returns', title: 'Pratique extra · Acheter et échanger', goal: 'Comprendre un reçu, une taille et une politique de retour.', explanation: ['Un reçu prouve un achat ; un article peut parfois être échangé ou remboursé selon les conditions du magasin.', 'La taille et la couleur aident à choisir le vêtement adapté.'], questions: [
    Q('Quel document prouve un achat ?', ['Le reçu.', 'Le plan de la ville.', 'La carte de bibliothèque.'], 'Le reçu.', 'Le reçu mentionne généralement le paiement et les articles achetés.'),
    Q('Que signifie « échanger un article » ?', ['Le remplacer par un autre.', 'Le porter sans le payer.', 'Le donner au vendeur définitivement.'], 'Le remplacer par un autre.', 'Échanger consiste à remplacer un article selon les conditions prévues.'),
    Q('Un vêtement trop petit est…', ['trop étroit.', 'trop lumineux.', 'trop bruyant.'], 'trop étroit.', 'Un vêtement trop petit serre ou ne convient pas à la taille.'),
    Q('Avant de demander un remboursement, il est utile d’apporter…', ['le reçu.', 'un billet de bus.', 'une recette.'], 'le reçu.', 'Le reçu aide le magasin à retrouver et vérifier l’achat.'),
  ]},
  { id: 'culture-and-events', title: 'Pratique extra · Culture et événements', goal: 'Parler d’un spectacle, d’une exposition et d’une réservation.', explanation: ['Un spectacle peut être une pièce, un concert ou un film ; une exposition présente des œuvres ou des objets.', 'On réserve une place et on vérifie l’heure et le lieu de l’événement.'], questions: [
    Q('Où peut-on voir des tableaux exposés ?', ['Dans une galerie.', 'Dans une pharmacie.', 'Dans un garage.'], 'Dans une galerie.', 'Une galerie présente souvent des œuvres d’art.'),
    Q('Que réserve-t-on pour un concert ?', ['Une place.', 'Une ordonnance.', 'Une valise.'], 'Une place.', 'Le public réserve une place pour assister au concert.'),
    Q('Une pièce de théâtre se joue généralement…', ['sur une scène.', 'dans un supermarché.', 'sur un quai de gare.'], 'sur une scène.', 'Les comédiens jouent une pièce sur une scène.'),
    Q('Avant de partir à un événement, il faut vérifier…', ['l’heure et l’adresse.', 'la recette du dîner.', 'la pointure de l’artiste.'], 'l’heure et l’adresse.', 'Ces informations permettent d’arriver au bon endroit au bon moment.'),
  ]},
]);

appendExpansionLessons('b1-communication', [
  { id: 'present-a-project', title: 'Pratique extra · Présenter un projet', goal: 'Présenter un objectif, une méthode et un résultat attendu.', explanation: ['Une présentation professionnelle annonce le sujet, explique les étapes et précise le résultat attendu.', 'Des connecteurs comme d’abord, ensuite et enfin structurent l’exposé.'], questions: [
    Q('Quelle phrase annonce le sujet ?', ['Je vais vous présenter notre projet.', 'Je présente à vous hier.', 'Notre projet est une heure.'], 'Je vais vous présenter notre projet.', 'La phrase introduit explicitement le sujet de la présentation.'),
    Q('Quel connecteur annonce la deuxième étape ?', ['Ensuite.', 'Pourtant.', 'En conclusion.'], 'Ensuite.', '« Ensuite » indique l’étape qui suit la première.'),
    Q('Que précise un objectif ?', ['Le résultat que l’on veut atteindre.', 'La couleur du bureau.', 'Le nom du dernier client uniquement.'], 'Le résultat que l’on veut atteindre.', 'L’objectif décrit le résultat visé par le projet.'),
    Q('Quelle phrase conclut clairement une présentation ?', ['Pour conclure, voici les prochaines étapes.', 'Je n’ai rien dit.', 'D’abord, bonjour demain.'], 'Pour conclure, voici les prochaines étapes.', 'La formule annonce une synthèse et la suite du travail.'),
  ]},
  { id: 'negotiate-a-date', title: 'Pratique extra · Négocier un rendez-vous', goal: 'Proposer un créneau, exprimer une contrainte et trouver un compromis.', explanation: ['Pour négocier, formulez une proposition, expliquez une contrainte et offrez une autre possibilité.', '« Seriez-vous disponible… ? » et « Cela vous conviendrait-il ? » sont des questions courtoises.'], questions: [
    Q('Quelle phrase propose un créneau poliment ?', ['Seriez-vous disponible jeudi matin ?', 'Viens jeudi ou rien.', 'Jeudi est une couleur.'], 'Seriez-vous disponible jeudi matin ?', 'Le conditionnel rend la proposition plus courtoise.'),
    Q('Quelle formule exprime une contrainte ?', ['Je ne suis pas disponible avant 14 heures.', 'Je suis une réunion.', 'Je préfère la porte bleue.'], 'Je ne suis pas disponible avant 14 heures.', 'La phrase précise clairement une limite d’horaire.'),
    Q('Quel connecteur propose une alternative ?', ['Sinon, nous pouvons nous voir vendredi.', 'Malgré jamais le mardi.', 'Auparavant donc demain hier.'], 'Sinon, nous pouvons nous voir vendredi.', '« Sinon » introduit une autre possibilité.'),
    Q('Comment vérifier qu’un compromis convient ?', ['Cela vous conviendrait-il ?', 'Vous avez fini hier ?', 'Où est votre couleur ?'], 'Cela vous conviendrait-il ?', 'La question vérifie poliment l’accord de l’interlocuteur.'),
  ]},
  { id: 'summarize-an-article', title: 'Pratique extra · Résumer un article', goal: 'Distinguer l’idée principale des détails secondaires.', explanation: ['Un résumé retient le sujet, l’idée centrale et les faits essentiels sans recopier chaque détail.', 'On peut présenter le thème avec « l’article porte sur… » puis résumer la conclusion.'], questions: [
    Q('Que doit contenir un résumé ?', ['L’idée principale et les faits essentiels.', 'Chaque phrase recopiée mot à mot.', 'Seulement le titre.'], 'L’idée principale et les faits essentiels.', 'Le résumé conserve les informations centrales de façon concise.'),
    Q('Quelle formule introduit le thème ?', ['L’article porte sur…', 'L’article mange…', 'L’article habite…'], 'L’article porte sur…', 'Cette expression annonce le sujet d’un article.'),
    Q('Quel détail peut-on souvent omettre ?', ['Un exemple secondaire non essentiel.', 'La conclusion principale.', 'Le thème central.'], 'Un exemple secondaire non essentiel.', 'Un résumé privilégie les idées centrales plutôt que chaque illustration.'),
    Q('Un résumé efficace est généralement…', ['plus court que le texte original.', 'plus long que le texte entier.', 'sans rapport avec le texte.'], 'plus court que le texte original.', 'La synthèse condense le contenu principal.'),
  ]},
  { id: 'handle-disagreement', title: 'Pratique extra · Gérer un désaccord', goal: 'Exprimer un désaccord sans interrompre la discussion.', explanation: ['On peut reconnaître le point de vue de l’autre avant d’expliquer son désaccord.', '« Je comprends votre argument, cependant… » maintient un ton respectueux.'], questions: [
    Q('Quelle formule reconnaît le point de vue adverse ?', ['Je comprends votre argument.', 'Votre avis ne compte pas.', 'Vous avez tort depuis toujours.'], 'Je comprends votre argument.', 'La formule montre que l’on a entendu l’argument.'),
    Q('Quel connecteur introduit une réserve ?', ['Cependant.', 'Par conséquent.', 'En premier lieu.'], 'Cependant.', '« Cependant » introduit un contraste ou une réserve.'),
    Q('Quelle réponse favorise une discussion constructive ?', ['Pourriez-vous préciser ce point ?', 'Je refuse d’écouter.', 'La discussion est finie sans raison.'], 'Pourriez-vous préciser ce point ?', 'Une demande de précision permet de mieux comprendre l’autre avis.'),
    Q('Après un désaccord, une bonne conclusion peut…', ['proposer un compromis.', 'attaquer la personne.', 'changer de sujet sans prévenir.'], 'proposer un compromis.', 'Un compromis cherche une solution acceptable pour les deux parties.'),
  ]},
  { id: 'formal-email', title: 'Pratique extra · Rédiger un courriel professionnel', goal: 'Organiser un message formel de l’objet à la formule de clôture.', explanation: ['Un courriel professionnel comprend un objet précis, une formule d’appel, un message organisé et une clôture polie.', 'La demande doit être formulée clairement et les pièces jointes mentionnées.'], questions: [
    Q('Quel objet est le plus informatif ?', ['Demande de rendez-vous — projet Horizon', 'Bonjour', 'À lire un jour'], 'Demande de rendez-vous — projet Horizon', 'L’objet résume précisément la raison du message.'),
    Q('Quelle formule convient à un destinataire formel ?', ['Madame, Monsieur,', 'Coucou toi,', 'Salut les gens,'], 'Madame, Monsieur,', 'Cette formule convient quand le destinataire n’est pas identifié précisément.'),
    Q('Comment signaler un document joint ?', ['Vous trouverez le document en pièce jointe.', 'J’ai caché un papier.', 'Le document est dans la rue.'], 'Vous trouverez le document en pièce jointe.', 'La formule indique clairement la présence d’un fichier joint.'),
    Q('Quelle clôture est formelle et polie ?', ['Cordialement,', 'À plus,', 'Ciao les amis,'], 'Cordialement,', '« Cordialement » convient à de nombreux courriels professionnels.'),
  ]},
  { id: 'explain-a-process', title: 'Pratique extra · Expliquer une procédure', goal: 'Donner des étapes et des conditions dans le bon ordre.', explanation: ['Une procédure s’explique étape par étape : commencez par le préalable, poursuivez avec les actions et terminez par le résultat.', 'D’abord, ensuite, avant de et une fois que aident à préciser l’ordre.'], questions: [
    Q('Quel connecteur introduit la première étape ?', ['D’abord.', 'Enfin.', 'En revanche.'], 'D’abord.', '« D’abord » annonce le début d’une procédure.'),
    Q('Quelle phrase exprime une condition préalable ?', ['Avant de signer, vérifiez les informations.', 'Après avoir signé, inventez les informations.', 'Signé parce que demain.'], 'Avant de signer, vérifiez les informations.', 'La vérification doit avoir lieu avant la signature.'),
    Q('Quel connecteur annonce le résultat une fois l’action terminée ?', ['Une fois que.', 'Malgré.', 'Jamais pendant.'], 'Une fois que.', 'L’expression marque le moment où la condition est achevée.'),
    Q('Une procédure claire doit être…', ['ordonnée et précise.', 'mélangée et contradictoire.', 'sans verbes d’action.'], 'ordonnée et précise.', 'L’ordre permet de suivre correctement les étapes.'),
  ]},
  { id: 'express-uncertainty', title: 'Pratique extra · Exprimer une hypothèse', goal: 'Présenter une possibilité sans la confondre avec un fait certain.', explanation: ['Il est possible que, peut-être et il semblerait que indiquent une information incertaine.', 'Une hypothèse peut être suivie d’une vérification ou d’une conséquence possible.'], questions: [
    Q('Quelle formule exprime une possibilité ?', ['Il est possible que le train soit retardé.', 'Le train est certainement déjà parti.', 'Je confirme sans vérifier.'], 'Il est possible que le train soit retardé.', 'La formule indique une possibilité, pas une certitude.'),
    Q('Quel adverbe marque une incertitude ?', ['Peut-être.', 'Absolument.', 'Jamais dans aucun cas.'], 'Peut-être.', '« Peut-être » signale que l’information n’est pas certaine.'),
    Q('Comment vérifier une hypothèse ?', ['Je vais consulter le site officiel.', 'Je vais répéter la rumeur.', 'Je vais supprimer l’horaire.'], 'Je vais consulter le site officiel.', 'Une source fiable permet de vérifier l’information.'),
    Q('Quelle phrase distingue un fait d’une supposition ?', ['Je n’en suis pas certain, mais le colis arrivera peut-être demain.', 'Le colis arrivera demain, je le sais sans preuve.', 'Le colis est un peut-être.'], 'Je n’en suis pas certain, mais le colis arrivera peut-être demain.', 'La phrase signale explicitement l’incertitude.'),
  ]},
  { id: 'customer-service-call', title: 'Pratique extra · Appeler un service client', goal: 'Présenter une demande, vérifier les informations et conclure un appel.', explanation: ['Lors d’un appel, exposez le motif, donnez la référence utile et reformulez la solution convenue.', 'Avant de raccrocher, vérifiez le délai et le numéro de suivi éventuel.'], questions: [
    Q('Quelle information aide à retrouver un dossier ?', ['La référence du dossier.', 'La couleur de la voiture.', 'Le titre d’un livre.'], 'La référence du dossier.', 'La référence permet au conseiller de consulter le bon dossier.'),
    Q('Que faire après avoir entendu une solution ?', ['La reformuler pour vérifier qu’on a compris.', 'Raccrocher sans répondre.', 'Changer de sujet immédiatement.'], 'La reformuler pour vérifier qu’on a compris.', 'La reformulation permet de confirmer les détails convenus.'),
    Q('Quelle question vérifie un délai ?', ['Sous combien de jours le remboursement sera-t-il effectué ?', 'Combien de livres avez-vous lus ?', 'Quel temps fera-t-il à Noël ?'], 'Sous combien de jours le remboursement sera-t-il effectué ?', 'La question demande précisément le délai de traitement.'),
    Q('Quelle clôture est adaptée ?', ['Merci pour votre aide, bonne journée.', 'Tu es nul, au revoir.', 'Je raccroche sans raison.'], 'Merci pour votre aide, bonne journée.', 'La formule remercie le conseiller et termine poliment l’appel.'),
  ]},
]);

appendExpansionLessons('b1-grammar', [
  { id: 'passive-voice', title: 'Pratique extra · La voix passive', goal: 'Mettre en avant une action ou son résultat plutôt que son auteur.', explanation: ['Le passif se forme avec être et le participe passé, qui s’accorde avec le sujet.', 'Exemple : « La décision a été annoncée hier ».'], questions: [
    Q('Les résultats ___ demain. (publier)', ['seront publiés', 'publieront', 'ont publier'], 'seront publiés', 'Le sujet résultats reçoit l’action ; on emploie le passif et l’accord pluriel.'),
    Q('Quelle phrase est au passif ?', ['La lettre a été envoyée hier.', 'Paul a envoyé la lettre.', 'Paul envoie la lettre.'], 'La lettre a été envoyée hier.', 'La lettre est sujet et reçoit l’action d’envoyer.'),
    Q('Le rapport ___ par la directrice. (rédiger)', ['a été rédigé', 'a rédigé', 'est rédiger'], 'a été rédigé', 'Au passif, l’auxiliaire être est suivi du participe passé.'),
    Q('Au passif, l’auteur de l’action peut être introduit par…', ['par.', 'depuis.', 'chez que.'], 'par.', 'Le complément d’agent est souvent introduit par « par ».'),
  ]},
  { id: 'plus-que-parfait', title: 'Pratique extra · Le plus-que-parfait', goal: 'Exprimer une action antérieure à un autre moment passé.', explanation: ['Le plus-que-parfait se forme avec l’imparfait de avoir ou être et le participe passé.', 'Il situe une action avant une autre action passée : « J’avais déjà mangé quand il est arrivé ».'], questions: [
    Q('Quand elle est arrivée, nous ___ déjà. (partir)', ['étions partis', 'sommes partis', 'partirons'], 'étions partis', 'Le départ a eu lieu avant son arrivée ; le plus-que-parfait convient.'),
    Q('Il a retrouvé le livre qu’il ___ la veille. (perdre)', ['avait perdu', 'a perdu', 'perdra'], 'avait perdu', 'La perte est antérieure au moment où il retrouve le livre.'),
    Q('Le plus-que-parfait utilise…', ['l’imparfait de l’auxiliaire et un participe passé.', 'le futur et un infinitif.', 'le présent et un adjectif.'], 'l’imparfait de l’auxiliaire et un participe passé.', 'C’est la structure de formation du plus-que-parfait.'),
    Q('Elle ___ avant que le film ne commence. (arriver)', ['était arrivée', 'est arrivée demain', 'arriverait'], 'était arrivée', 'Son arrivée précède le début du film dans le passé.'),
  ]},
  { id: 'subjunctive-opinion', title: 'Pratique extra · Le subjonctif après une nécessité', goal: 'Employer le subjonctif après une expression de nécessité ou de volonté.', explanation: ['Il faut que, bien que et certaines expressions de volonté sont suivies du subjonctif.', 'Avec il faut que, on dit par exemple « il faut que tu sois prêt ».'], questions: [
    Q('Il faut que vous ___ à l’heure. (être)', ['soyez', 'êtes', 'serez'], 'soyez', 'Après « il faut que », être se met au subjonctif : soyez.'),
    Q('Je souhaite qu’elle ___ avec nous. (venir)', ['vienne', 'vient', 'viendra'], 'vienne', 'La volonté introduite par que entraîne le subjonctif.'),
    Q('Quelle expression appelle souvent le subjonctif ?', ['Bien qu’il soit tard.', 'Il est certain qu’il vient.', 'Je sais qu’il vient.'], 'Bien qu’il soit tard.', '« Bien que » est suivi du subjonctif.'),
    Q('Il est nécessaire que nous ___ le dossier. (finir)', ['finissions', 'finissons', 'finirons'], 'finissions', 'Après « il est nécessaire que », employer le subjonctif.'),
  ]},
  { id: 'reported-speech', title: 'Pratique extra · Rapporter les paroles', goal: 'Rapporter une question ou une déclaration de façon indirecte.', explanation: ['On peut rapporter une déclaration avec que et une question avec si ou un mot interrogatif.', 'Au passé, certains temps peuvent reculer selon le contexte : « Il a dit qu’il était prêt ».'], questions: [
    Q('Elle demande : « Tu viens ? » → Elle demande ___ je viens.', ['si', 'que', 'dont'], 'si', 'Une question fermée devient une interrogative indirecte avec « si ».'),
    Q('Il dit : « Je suis prêt. » → Il dit qu’il ___ prêt.', ['est', 'soit', 'était hier'], 'est', 'Au présent, le verbe reste au présent dans le discours indirect.'),
    Q('Elle a dit : « Je suis fatiguée. » → Elle a dit qu’elle ___ fatiguée.', ['était', 'est demain', 'soit'], 'était', 'Après un verbe introducteur au passé, le présent recule souvent à l’imparfait.'),
    Q('Il demande : « Où habites-tu ? » → Il demande où j’___', ['habite', 'habites-tu', 'habiterai hier'], 'habite', 'La question indirecte garde l’ordre sujet-verbe.'),
  ]},
  { id: 'connectors-concession', title: 'Pratique extra · Exprimer une concession', goal: 'Opposer une réserve à une idée sans annuler l’argument principal.', explanation: ['Cependant, pourtant et néanmoins introduisent un contraste entre deux idées.', 'Même si introduit une concession et se construit avec l’indicatif.'], questions: [
    Q('Il pleut ; ___, nous allons sortir.', ['pourtant', 'donc', 'parce que'], 'pourtant', 'La sortie contraste avec la pluie.'),
    Q('Quelle phrase exprime une concession ?', ['Même si le trajet est long, il vaut la peine.', 'Le trajet est long parce que le train.', 'Le trajet donc la pluie.'], 'Même si le trajet est long, il vaut la peine.', 'La phrase reconnaît une difficulté sans abandonner l’idée.'),
    Q('Quel connecteur signifie ici « malgré cela » ?', ['Néanmoins.', 'D’abord.', 'Grâce à.'], 'Néanmoins.', 'Néanmoins introduit une idée qui contraste avec ce qui précède.'),
    Q('Quel mode suit normalement « même si » ?', ['L’indicatif.', 'L’infinitif uniquement.', 'Le participe présent uniquement.'], 'L’indicatif.', 'Même si est suivi de l’indicatif.'),
  ]},
  { id: 'cause-purpose', title: 'Pratique extra · Cause, but et conséquence', goal: 'Choisir le connecteur logique adapté à une relation entre deux faits.', explanation: ['Parce que et puisque introduisent la cause ; afin de indique le but ; donc marque la conséquence.', 'Le connecteur doit exprimer le lien logique voulu.'], questions: [
    Q('Elle économise ___ acheter un vélo.', ['afin d’', 'donc', 'parce qu’'], 'afin d’', 'Acheter un vélo est le but de l’épargne.'),
    Q('Le vol est annulé ___ le mauvais temps.', ['à cause du', 'afin du', 'donc du'], 'à cause du', 'Le mauvais temps est la cause de l’annulation.'),
    Q('Il a oublié son passeport, ___ il ne peut pas embarquer.', ['donc', 'afin que', 'malgré'], 'donc', 'L’impossibilité d’embarquer est la conséquence de l’oubli.'),
    Q('Quelle expression introduit un objectif ?', ['Dans le but de.', 'À cause de.', 'En revanche.'], 'Dans le but de.', 'Cette expression annonce l’objectif d’une action.'),
  ]},
  { id: 'pronoun-order', title: 'Pratique extra · L’ordre des pronoms', goal: 'Placer plusieurs pronoms avant le verbe à l’impératif négatif et au présent.', explanation: ['Au présent, les pronoms compléments se placent généralement avant le verbe : « Je le lui donne ».', 'À l’impératif affirmatif, ils suivent le verbe : « Donne-le-lui ».'], questions: [
    Q('Je donne le dossier à Marc. → Je ___ donne.', ['le lui', 'lui le', 'le à lui'], 'le lui', 'Le COD précède le COI : « je le lui donne ».'),
    Q('Tu prêtes ta voiture à tes parents ? → Tu ___ prêtes ?', ['la leur', 'leur la', 'les leur'], 'la leur', 'La voiture est COD féminin ; à tes parents devient leur.'),
    Q('À l’impératif affirmatif : « Donne le livre à Paul ! »', ['Donne-le-lui !', 'Le lui donne !', 'Donne lui-le !'], 'Donne-le-lui !', 'À l’impératif affirmatif, les pronoms suivent le verbe avec des traits d’union.'),
    Q('Elle montre les photos à sa sœur. → Elle ___ montre.', ['les lui', 'lui les', 'les à elle'], 'les lui', 'Le COD les se place avant le COI lui.'),
  ]},
  { id: 'past-participle-agreement', title: 'Pratique extra · L’accord du participe passé', goal: 'Repérer l’accord avec être et le complément direct placé avant.', explanation: ['Avec être, le participe passé s’accorde généralement avec le sujet.', 'Avec avoir, il s’accorde avec le complément direct seulement si celui-ci est placé avant le verbe.'], questions: [
    Q('Elles sont ___ tôt. (arriver)', ['arrivées', 'arrivé', 'arrivés'], 'arrivées', 'Avec être, arrivée s’accorde avec le sujet féminin pluriel.'),
    Q('Les lettres que j’ai ___ sont sur la table. (écrire)', ['écrites', 'écrit', 'écrits'], 'écrites', 'Le COD féminin pluriel « les lettres » précède le verbe.'),
    Q('Il a ___ ses clés. (perdre)', ['perdu', 'perdue', 'perdus'], 'perdu', 'Avec avoir, le COD suit le verbe : pas d’accord ici.'),
    Q('Quelle phrase est correctement accordée ?', ['Elles sont parties tôt.', 'Elles sont parti tôt.', 'Elles ont parties tôt.'], 'Elles sont parties tôt.', 'Partir se conjugue avec être et s’accorde avec elles.'),
  ]},
]);

appendListeningLessons('a1-communication', [
  { id: 'library-card', title: 'À la bibliothèque', goal: 'Comprendre comment emprunter un livre et obtenir une carte.', explanation: ['Écoutez les documents demandés et la durée du prêt.'], dialogue: [['Bibliothécaire', 'Bonjour, vous avez une carte de bibliothèque ?'], ['Lina', 'Non. Comment est-ce que je peux en faire une ?'], ['Bibliothécaire', 'Il me faut une pièce d’identité et un justificatif de domicile.'], ['Lina', 'Combien de livres puis-je emprunter ?'], ['Bibliothécaire', 'Cinq livres pour trois semaines.'], ['Lina', 'Merci, voici mes documents.']], questions: [
    Q('Lina a-t-elle déjà une carte ?', ['Non.', 'Oui, depuis trois ans.', 'Elle ne sait pas.'], 'Non.', 'Elle demande comment obtenir une carte.'),
    Q('Quels documents doit-elle présenter ?', ['Une pièce d’identité et un justificatif de domicile.', 'Un billet de train.', 'Un passeport et une photo de classe.'], 'Une pièce d’identité et un justificatif de domicile.', 'La bibliothécaire demande ces deux documents.'),
    Q('Combien de livres peut-elle emprunter ?', ['Cinq.', 'Trois.', 'Dix.'], 'Cinq.', 'La bibliothécaire autorise cinq livres.'),
    Q('Pour combien de temps ?', ['Trois semaines.', 'Deux jours.', 'Cinq mois.'], 'Trois semaines.', 'Le prêt dure trois semaines.'),
  ]},
  { id: 'supermarket', title: 'Au supermarché', goal: 'Suivre une courte demande pour trouver un produit.', explanation: ['Repérez le produit recherché et le rayon indiqué.'], dialogue: [['Client', 'Excusez-moi, où est le lait ?'], ['Employée', 'Au fond, dans le rayon frais.'], ['Client', 'Et les œufs ?'], ['Employée', 'Juste à côté du lait.'], ['Client', 'Merci. Est-ce qu’il y a aussi du lait sans lactose ?'], ['Employée', 'Oui, sur l’étagère du haut.']], questions: [
    Q('Quel produit le client cherche-t-il d’abord ?', ['Du lait.', 'Du pain.', 'Du fromage.'], 'Du lait.', 'Il demande où se trouve le lait.'),
    Q('Dans quel rayon est-il ?', ['Dans le rayon frais.', 'Au rayon des livres.', 'Près des vêtements.'], 'Dans le rayon frais.', 'L’employée l’indique au fond, dans le rayon frais.'),
    Q('Où sont les œufs ?', ['À côté du lait.', 'À l’entrée.', 'Au-dessus des caisses.'], 'À côté du lait.', 'L’employée dit qu’ils sont juste à côté.'),
    Q('Où se trouve le lait sans lactose ?', ['Sur l’étagère du haut.', 'Au rayon des fruits.', 'Près de la porte.'], 'Sur l’étagère du haut.', 'C’est l’indication donnée par l’employée.'),
  ]},
  { id: 'post-office', title: 'À la poste', goal: 'Comprendre l’envoi d’une lettre et le prix d’un timbre.', explanation: ['Écoutez le type d’envoi choisi et le coût annoncé.'], dialogue: [['Employé', 'Bonjour, vous souhaitez envoyer cette lettre où ?'], ['Client', 'À Bordeaux, en France.'], ['Employé', 'En lettre normale ou en recommandé ?'], ['Client', 'En lettre normale, s’il vous plaît.'], ['Employé', 'Le timbre coûte un euro cinquante.'], ['Client', 'Voilà deux euros.']], questions: [
    Q('Où le client envoie-t-il sa lettre ?', ['À Bordeaux.', 'À Lille.', 'À Montréal.'], 'À Bordeaux.', 'Le client précise Bordeaux, en France.'),
    Q('Quel type d’envoi choisit-il ?', ['Une lettre normale.', 'Un colis express.', 'Une lettre recommandée.'], 'Une lettre normale.', 'Il demande une lettre normale.'),
    Q('Combien coûte le timbre ?', ['Un euro cinquante.', 'Deux euros.', 'Un euro.'], 'Un euro cinquante.', 'L’employé annonce un euro cinquante.'),
    Q('Combien le client donne-t-il ?', ['Deux euros.', 'Un euro cinquante.', 'Cinq euros.'], 'Deux euros.', 'Le client donne deux euros.'),
  ]},
  { id: 'class-timetable', title: 'Parler de son emploi du temps', goal: 'Repérer les jours et les heures d’un cours.', explanation: ['Écoutez le jour, l’heure et la salle du cours.'], dialogue: [['Mila', 'Tu as français quand cette semaine ?'], ['Noah', 'Mardi et jeudi, à neuf heures.'], ['Mila', 'Dans quelle salle ?'], ['Noah', 'Salle 12, au premier étage.'], ['Mila', 'Moi, j’ai le cours mercredi à dix heures.'], ['Noah', 'Alors, on se voit à la bibliothèque après.']], questions: [
    Q('Quels jours Noah a-t-il français ?', ['Mardi et jeudi.', 'Lundi et mercredi.', 'Jeudi seulement.'], 'Mardi et jeudi.', 'Noah cite mardi et jeudi.'),
    Q('À quelle heure commence son cours ?', ['À neuf heures.', 'À dix heures.', 'À midi.'], 'À neuf heures.', 'Il dit que le cours est à neuf heures.'),
    Q('Dans quelle salle ?', ['La salle 12.', 'La salle 2.', 'La salle 20.'], 'La salle 12.', 'Noah indique la salle 12.'),
    Q('Quand Mila a-t-elle son cours ?', ['Mercredi à dix heures.', 'Jeudi à neuf heures.', 'Mardi à midi.'], 'Mercredi à dix heures.', 'Mila précise mercredi à dix heures.'),
  ]},
  { id: 'train-ticket', title: 'Acheter un billet de train', goal: 'Comprendre une destination, un horaire et un tarif.', explanation: ['Repérez la destination, l’heure de départ et le prix du billet.'], dialogue: [['Agent', 'Bonjour, où allez-vous ?'], ['Voyageur', 'À Dijon, s’il vous plaît.'], ['Agent', 'Le prochain train part à onze heures vingt.'], ['Voyageur', 'C’est direct ?'], ['Agent', 'Oui. Le billet coûte vingt-deux euros.'], ['Voyageur', 'Très bien, j’en prends un.']], questions: [
    Q('Quelle est la destination ?', ['Dijon.', 'Lyon.', 'Bordeaux.'], 'Dijon.', 'Le voyageur demande un billet pour Dijon.'),
    Q('À quelle heure part le prochain train ?', ['À onze heures vingt.', 'À midi vingt.', 'À dix heures vingt.'], 'À onze heures vingt.', 'L’agent annonce onze heures vingt.'),
    Q('Le train est-il direct ?', ['Oui.', 'Non, il y a deux changements.', 'L’agent ne le sait pas.'], 'Oui.', 'L’agent confirme que le train est direct.'),
    Q('Combien coûte le billet ?', ['Vingt-deux euros.', 'Douze euros.', 'Trente-deux euros.'], 'Vingt-deux euros.', 'Le prix annoncé est de vingt-deux euros.'),
  ]},
  { id: 'restaurant-table', title: 'Réserver une table', goal: 'Comprendre une réservation et préciser le nombre de personnes.', explanation: ['Écoutez le jour, l’heure et le nombre de personnes indiqués au téléphone.'], dialogue: [['Serveuse', 'Restaurant Le Jardin, bonjour.'], ['Client', 'Bonsoir, je voudrais réserver une table pour trois personnes.'], ['Serveuse', 'Pour quel jour ?'], ['Client', 'Pour vendredi soir, à vingt heures.'], ['Serveuse', 'C’est noté, à quel nom ?'], ['Client', 'Au nom de Bernard.']], questions: [
    Q('Combien de personnes viennent ?', ['Trois.', 'Deux.', 'Quatre.'], 'Trois.', 'Le client réserve pour trois personnes.'),
    Q('Pour quel jour ?', ['Vendredi.', 'Samedi.', 'Jeudi.'], 'Vendredi.', 'La réservation est prévue vendredi soir.'),
    Q('À quelle heure ?', ['À vingt heures.', 'À dix-neuf heures.', 'À midi.'], 'À vingt heures.', 'Le client choisit vingt heures.'),
    Q('À quel nom est la réservation ?', ['Bernard.', 'Jardin.', 'Benoît.'], 'Bernard.', 'Le client donne le nom Bernard.'),
  ]},
  { id: 'lost-scarf', title: 'Un objet perdu', goal: 'Décrire un objet et donner le lieu où il a été perdu.', explanation: ['Écoutez la description de l’objet et le dernier endroit où il a été vu.'], dialogue: [['Employée', 'Bonjour, vous avez perdu quelque chose ?'], ['Client', 'Oui, une écharpe rouge.'], ['Employée', 'Où l’avez-vous vue pour la dernière fois ?'], ['Client', 'Dans le bus numéro 5, ce matin.'], ['Employée', 'Je vais vérifier au dépôt. Laissez votre numéro.'], ['Client', 'Merci, c’est le 06 24 18 30 55.']], questions: [
    Q('Quel objet a été perdu ?', ['Une écharpe.', 'Un parapluie.', 'Un sac.'], 'Une écharpe.', 'Le client parle d’une écharpe rouge.'),
    Q('De quelle couleur est-elle ?', ['Rouge.', 'Bleue.', 'Noire.'], 'Rouge.', 'L’écharpe est rouge.'),
    Q('Où le client l’a-t-il vue pour la dernière fois ?', ['Dans le bus numéro 5.', 'À la gare.', 'Dans un café.'], 'Dans le bus numéro 5.', 'Il l’a vue dans le bus 5.'),
    Q('Que laisse le client ?', ['Son numéro de téléphone.', 'Son adresse e-mail seulement.', 'Son billet de bus.'], 'Son numéro de téléphone.', 'L’employée lui demande un numéro pour le rappeler.'),
  ]},
  { id: 'weather-clothes', title: 'Choisir ses vêtements selon la météo', goal: 'Comprendre une prévision et le conseil vestimentaire.', explanation: ['Écoutez la température prévue et les vêtements conseillés.'], dialogue: [['Mère', 'Tu as regardé la météo pour demain ?'], ['Fils', 'Oui, il fera froid et il y aura du vent.'], ['Mère', 'Prends ton manteau et une écharpe.'], ['Fils', 'Il va pleuvoir aussi ?'], ['Mère', 'Non, mais le ciel sera nuageux.'], ['Fils', 'D’accord, je prends mon parapluie quand même.']], questions: [
    Q('Quel temps fera-t-il ?', ['Froid et venteux.', 'Chaud et ensoleillé.', 'Très pluvieux.'], 'Froid et venteux.', 'Le fils annonce du froid et du vent.'),
    Q('Quels vêtements la mère conseille-t-elle ?', ['Un manteau et une écharpe.', 'Un short et des sandales.', 'Un maillot de bain.'], 'Un manteau et une écharpe.', 'Elle conseille de se couvrir.'),
    Q('Est-ce qu’il va pleuvoir ?', ['Non.', 'Oui, toute la journée.', 'Il ne le sait pas.'], 'Non.', 'La mère répond qu’il ne pleuvra pas.'),
    Q('Comment sera le ciel ?', ['Nuageux.', 'Sans nuages.', 'Avec de la neige.'], 'Nuageux.', 'La mère annonce un ciel nuageux.'),
  ]},
  { id: 'ask-for-help', title: 'Demander de l’aide à l’école', goal: 'Comprendre une difficulté et une proposition d’aide.', explanation: ['Repérez la matière, la difficulté et le moment proposé pour réviser.'], dialogue: [['Élève', 'Je ne comprends pas l’exercice de maths.'], ['Camarade', 'Tu veux que je t’explique ?'], ['Élève', 'Oui, surtout la question numéro trois.'], ['Camarade', 'On peut la regarder ensemble à la pause.'], ['Élève', 'Merci, la pause est à dix heures ?'], ['Camarade', 'Oui, dans quinze minutes.']], questions: [
    Q('Dans quelle matière est l’exercice ?', ['En mathématiques.', 'En français.', 'En histoire.'], 'En mathématiques.', 'L’élève parle d’un exercice de maths.'),
    Q('Quelle question pose problème ?', ['La numéro trois.', 'La première.', 'La dernière.'], 'La numéro trois.', 'Il précise que la difficulté concerne la question trois.'),
    Q('Quand vont-ils regarder l’exercice ?', ['À la pause.', 'Après les cours demain.', 'Pendant le dîner.'], 'À la pause.', 'Le camarade propose de regarder l’exercice à la pause.'),
    Q('Dans combien de temps est la pause ?', ['Quinze minutes.', 'Dix minutes.', 'Une heure.'], 'Quinze minutes.', 'Le camarade répond qu’elle est dans quinze minutes.'),
  ]},
  { id: 'invite-for-lunch', title: 'Inviter quelqu’un à déjeuner', goal: 'Comprendre une invitation, une heure et une réponse.', explanation: ['Écoutez le lieu proposé et l’heure du rendez-vous.'], dialogue: [['Emma', 'Tu veux déjeuner avec moi demain ?'], ['Louis', 'Oui, avec plaisir. Où est-ce qu’on se retrouve ?'], ['Emma', 'Devant le café de la place.'], ['Louis', 'À quelle heure ?'], ['Emma', 'À midi et quart.'], ['Louis', 'Parfait, à demain !']], questions: [
    Q('Quand Emma propose-t-elle de déjeuner ?', ['Demain.', 'Aujourd’hui.', 'Dimanche prochain.'], 'Demain.', 'Elle invite Louis pour le lendemain.'),
    Q('Où se retrouvent-ils ?', ['Devant le café de la place.', 'À la gare.', 'Dans la salle de classe.'], 'Devant le café de la place.', 'Emma indique le café de la place.'),
    Q('À quelle heure ?', ['À midi et quart.', 'À midi pile.', 'À une heure et demie.'], 'À midi et quart.', 'Le rendez-vous est à 12 h 15.'),
    Q('Louis accepte-t-il ?', ['Oui.', 'Non.', 'Il ne répond pas.'], 'Oui.', 'Il répond « avec plaisir ».'),
  ]},
]);

appendListeningLessons('a2-communication', [
  { id: 'hotel-change', title: 'Modifier une réservation d’hôtel', goal: 'Comprendre une demande de modification et les frais éventuels.', explanation: ['Repérez les nouvelles dates et la condition tarifaire annoncée.'], dialogue: [['Cliente', 'Bonjour, je voudrais décaler ma réservation d’une journée.'], ['Réceptionniste', 'Vous arrivez donc vendredi au lieu de jeudi ?'], ['Cliente', 'Exactement. Est-ce que le prix change ?'], ['Réceptionniste', 'Non, la chambre est au même tarif.'], ['Cliente', 'Et le petit-déjeuner est toujours inclus ?'], ['Réceptionniste', 'Oui, pour les deux nuits.']], questions: [
    Q('Quel changement demande la cliente ?', ['Arriver un jour plus tard.', 'Rester une semaine de plus.', 'Changer d’hôtel.'], 'Arriver un jour plus tard.', 'Elle souhaite décaler sa réservation d’une journée.'),
    Q('Quel jour arrivera-t-elle ?', ['Vendredi.', 'Jeudi.', 'Samedi.'], 'Vendredi.', 'La réceptionniste confirme une arrivée vendredi.'),
    Q('Le prix de la chambre change-t-il ?', ['Non.', 'Oui, il augmente.', 'La réceptionniste ne sait pas.'], 'Non.', 'La chambre reste au même tarif.'),
    Q('Le petit-déjeuner est-il inclus ?', ['Oui, pour les deux nuits.', 'Non, jamais.', 'Seulement le jeudi.'], 'Oui, pour les deux nuits.', 'La réceptionniste confirme qu’il est inclus.'),
  ]},
  { id: 'flight-luggage', title: 'À l’aéroport', goal: 'Comprendre une limite de bagage et l’heure d’embarquement.', explanation: ['Écoutez le poids autorisé et l’heure à laquelle les passagers doivent rejoindre la porte.'], dialogue: [['Voyageur', 'Est-ce que ce sac peut aller en cabine ?'], ['Agent', 'Oui, mais il ne doit pas dépasser huit kilos.'], ['Voyageur', 'Il en pèse sept.'], ['Agent', 'Alors, c’est bon. Votre embarquement commence à 16 h 10.'], ['Voyageur', 'Quelle est la porte ?'], ['Agent', 'La porte B12. Présentez-vous quinze minutes avant.']], questions: [
    Q('Combien pèse le bagage cabine au maximum ?', ['Huit kilos.', 'Sept kilos.', 'Dix kilos.'], 'Huit kilos.', 'L’agent fixe la limite à huit kilos.'),
    Q('Combien pèse le sac du voyageur ?', ['Sept kilos.', 'Huit kilos.', 'Six kilos.'], 'Sept kilos.', 'Le voyageur annonce sept kilos.'),
    Q('Quand commence l’embarquement ?', ['À 16 h 10.', 'À 16 h 15.', 'À 17 h 10.'], 'À 16 h 10.', 'L’agent annonce 16 h 10.'),
    Q('Quelle est la porte ?', ['B12.', 'B21.', 'A12.'], 'B12.', 'Le numéro donné est la porte B12.'),
  ]},
  { id: 'car-rental', title: 'Louer une voiture', goal: 'Repérer les conditions d’une location et les options choisies.', explanation: ['Écoutez la durée, la catégorie de véhicule et les options comprises.'], dialogue: [['Employé', 'Vous louez la voiture pour combien de jours ?'], ['Client', 'Quatre jours, du lundi au vendredi.'], ['Employé', 'Vous préférez une petite voiture ou un modèle familial ?'], ['Client', 'Une petite voiture, s’il vous plaît. L’assurance est incluse ?'], ['Employé', 'L’assurance de base, oui. Le GPS coûte cinq euros par jour.'], ['Client', 'Je prendrai le GPS uniquement pour le premier jour.']], questions: [
    Q('Combien de jours le client loue-t-il la voiture ?', ['Quatre jours.', 'Trois jours.', 'Cinq jours.'], 'Quatre jours.', 'Il indique une location de quatre jours.'),
    Q('Quel type de voiture choisit-il ?', ['Une petite voiture.', 'Un modèle familial.', 'Un camion.'], 'Une petite voiture.', 'Il choisit une petite voiture.'),
    Q('Quelle assurance est comprise ?', ['L’assurance de base.', 'Toutes les assurances.', 'Aucune assurance.'], 'L’assurance de base.', 'L’employé confirme que l’assurance de base est incluse.'),
    Q('Combien de jours prendra-t-il le GPS ?', ['Un jour.', 'Quatre jours.', 'Deux jours.'], 'Un jour.', 'Il choisit le GPS uniquement pour le premier jour.'),
  ]},
  { id: 'apartment-visit', title: 'Visiter un appartement', goal: 'Comprendre les caractéristiques d’un logement et la date de disponibilité.', explanation: ['Repérez le nombre de pièces, les équipements et la date à laquelle le logement est libre.'], dialogue: [['Agent', 'L’appartement fait deux pièces et donne sur une cour calme.'], ['Candidate', 'La cuisine est équipée ?'], ['Agent', 'Oui, il y a un four et un réfrigérateur.'], ['Candidate', 'Le loyer comprend les charges ?'], ['Agent', 'L’eau est comprise, mais pas l’électricité.'], ['Candidate', 'À partir de quand est-il disponible ?'], ['Agent', 'À partir du premier juillet.']], questions: [
    Q('Combien de pièces compte l’appartement ?', ['Deux.', 'Trois.', 'Quatre.'], 'Deux.', 'L’agent annonce deux pièces.'),
    Q('Quels équipements sont dans la cuisine ?', ['Un four et un réfrigérateur.', 'Une laveuse et un sèche-linge.', 'Un lave-vaisselle uniquement.'], 'Un four et un réfrigérateur.', 'Ce sont les deux appareils cités.'),
    Q('Quelle charge est comprise ?', ['L’eau.', 'L’électricité.', 'Le gaz et Internet.'], 'L’eau.', 'L’eau est incluse, mais pas l’électricité.'),
    Q('Quand l’appartement est-il disponible ?', ['Le premier juillet.', 'Le premier juin.', 'Le premier août.'], 'Le premier juillet.', 'L’agent indique le premier juillet.'),
  ]},
  { id: 'work-schedule', title: 'Organiser son horaire de travail', goal: 'Comprendre un changement de réunion et répartir les tâches.', explanation: ['Écoutez le nouvel horaire et les responsabilités de chaque collègue.'], dialogue: [['Mélanie', 'La réunion de l’équipe est déplacée à jeudi, à neuf heures.'], ['David', 'Jeudi matin, je dois accueillir un client.'], ['Mélanie', 'Tu peux nous rejoindre à dix heures ?'], ['David', 'Oui. Peux-tu commencer par le budget ?'], ['Mélanie', 'Bien sûr. Tu présenteras les résultats commerciaux.'], ['David', 'D’accord, je prépare les chiffres cet après-midi.']], questions: [
    Q('Quand la réunion est-elle déplacée ?', ['Jeudi à neuf heures.', 'Mercredi à dix heures.', 'Vendredi matin.'], 'Jeudi à neuf heures.', 'Mélanie annonce jeudi, à neuf heures.'),
    Q('Pourquoi David ne peut-il pas arriver à neuf heures ?', ['Il accueille un client.', 'Il est en vacances.', 'Il doit prendre un train.'], 'Il accueille un client.', 'Il doit accueillir un client jeudi matin.'),
    Q('À quelle heure peut-il rejoindre l’équipe ?', ['À dix heures.', 'À onze heures.', 'À neuf heures.'], 'À dix heures.', 'Mélanie lui propose de rejoindre l’équipe à dix heures.'),
    Q('Que présentera David ?', ['Les résultats commerciaux.', 'Le budget.', 'Le calendrier des congés.'], 'Les résultats commerciaux.', 'Mélanie lui confie la présentation des résultats commerciaux.'),
  ]},
  { id: 'museum-guided-tour', title: 'Visiter un musée', goal: 'Comprendre les horaires, le tarif et le début d’une visite guidée.', explanation: ['Repérez l’heure de fermeture et les conditions du tarif réduit.'], dialogue: [['Visiteuse', 'À quelle heure commence la visite guidée ?'], ['Agent', 'À quinze heures, dans la salle d’accueil.'], ['Visiteuse', 'Combien coûte l’entrée ?'], ['Agent', 'Douze euros, ou huit euros avec une carte étudiante.'], ['Visiteuse', 'Le musée ferme à quelle heure ?'], ['Agent', 'À dix-huit heures. La dernière entrée est à dix-sept heures trente.']], questions: [
    Q('À quelle heure commence la visite guidée ?', ['À quinze heures.', 'À dix-sept heures.', 'À huit heures.'], 'À quinze heures.', 'L’agent annonce quinze heures.'),
    Q('Où commence la visite ?', ['Dans la salle d’accueil.', 'À la sortie.', 'Dans la boutique.'], 'Dans la salle d’accueil.', 'Le lieu de départ indiqué est la salle d’accueil.'),
    Q('Quel est le tarif avec une carte étudiante ?', ['Huit euros.', 'Douze euros.', 'Dix-huit euros.'], 'Huit euros.', 'La réduction ramène le prix à huit euros.'),
    Q('À quelle heure a lieu la dernière entrée ?', ['À 17 h 30.', 'À 18 h.', 'À 15 h.'], 'À 17 h 30.', 'La dernière entrée précède la fermeture de trente minutes.'),
  ]},
  { id: 'sports-club', title: 'S’inscrire à un club de sport', goal: 'Comprendre les horaires, le matériel et les modalités d’inscription.', explanation: ['Écoutez les jours d’entraînement, le matériel prêté et le document à fournir.'], dialogue: [['Responsable', 'Les entraînements ont lieu le mardi et le jeudi à 18 h 30.'], ['Nouveau membre', 'Faut-il apporter un tapis ?'], ['Responsable', 'Non, nous en avons sur place. Apportez simplement une tenue confortable.'], ['Nouveau membre', 'Comment est-ce que je m’inscris ?'], ['Responsable', 'Remplissez ce formulaire et joignez un certificat médical.'], ['Nouveau membre', 'Je peux vous le donner jeudi ?'], ['Responsable', 'Oui, avant le début du cours.']], questions: [
    Q('Quels jours ont lieu les entraînements ?', ['Mardi et jeudi.', 'Lundi et mercredi.', 'Mercredi seulement.'], 'Mardi et jeudi.', 'Le responsable cite mardi et jeudi.'),
    Q('À quelle heure commencent-ils ?', ['À 18 h 30.', 'À 18 h.', 'À 19 h 30.'], 'À 18 h 30.', 'L’horaire est 18 h 30.'),
    Q('Quel matériel le club fournit-il ?', ['Un tapis.', 'Des chaussures.', 'Une tenue complète.'], 'Un tapis.', 'Le responsable dit que les tapis sont sur place.'),
    Q('Quel document faut-il joindre au formulaire ?', ['Un certificat médical.', 'Une facture de téléphone.', 'Un billet de train.'], 'Un certificat médical.', 'Le club demande un certificat médical.'),
  ]},
  { id: 'moving-day', title: 'Organiser un déménagement', goal: 'Comprendre une heure, un lieu et la répartition des cartons.', explanation: ['Repérez l’heure d’arrivée du camion et les objets que chaque personne transporte.'], dialogue: [['Ana', 'Le camion arrive samedi à huit heures.'], ['Louis', 'Je serai là. Tu as réservé l’ascenseur ?'], ['Ana', 'Oui, de huit à onze heures.'], ['Louis', 'Je m’occupe des cartons de livres.'], ['Ana', 'Parfait. Je vais emballer la vaisselle ce soir.'], ['Louis', 'Je prendrai aussi une couverture pour le canapé.']], questions: [
    Q('Quand le camion arrive-t-il ?', ['Samedi à huit heures.', 'Dimanche à onze heures.', 'Vendredi soir.'], 'Samedi à huit heures.', 'Ana indique samedi à huit heures.'),
    Q('Pour quelle période l’ascenseur est-il réservé ?', ['De huit à onze heures.', 'De onze à quatorze heures.', 'Toute la journée.'], 'De huit à onze heures.', 'La réservation couvre cette plage de trois heures.'),
    Q('Quels cartons Louis transporte-t-il ?', ['Ceux des livres.', 'Ceux de la vaisselle.', 'Ceux des vêtements.'], 'Ceux des livres.', 'Louis prend en charge les cartons de livres.'),
    Q('Que va emballer Ana ?', ['La vaisselle.', 'Le canapé.', 'Les livres.'], 'La vaisselle.', 'Ana prévoit d’emballer la vaisselle le soir même.'),
  ]},
  { id: 'change-appointment', title: 'Déplacer un rendez-vous', goal: 'Comprendre une indisponibilité et convenir d’une nouvelle heure.', explanation: ['Écoutez l’heure initiale, la contrainte et le nouveau créneau choisi.'], dialogue: [['Secrétaire', 'Votre rendez-vous est prévu mercredi à quatorze heures.'], ['Client', 'Je ne pourrai pas venir avant quinze heures.'], ['Secrétaire', 'Nous avons une place à quinze heures trente.'], ['Client', 'Cela me convient. Est-ce toujours avec le docteur Moreau ?'], ['Secrétaire', 'Oui, au même cabinet.'], ['Client', 'Merci, j’ai noté.']], questions: [
    Q('Quand le rendez-vous était-il prévu ?', ['Mercredi à quatorze heures.', 'Jeudi à quinze heures.', 'Mercredi à quinze heures trente.'], 'Mercredi à quatorze heures.', 'La secrétaire donne l’horaire initial.'),
    Q('Pourquoi le client demande-t-il un changement ?', ['Il ne peut pas venir avant quinze heures.', 'Il part en voyage.', 'Le cabinet est fermé.'], 'Il ne peut pas venir avant quinze heures.', 'Le client explique sa contrainte d’horaire.'),
    Q('Quelle nouvelle heure choisit-il ?', ['Quinze heures trente.', 'Quatorze heures trente.', 'Seize heures.'], 'Quinze heures trente.', 'Le créneau proposé à 15 h 30 lui convient.'),
    Q('Le médecin change-t-il ?', ['Non, c’est toujours le docteur Moreau.', 'Oui, il voit un autre médecin.', 'Le médecin n’est pas indiqué.'], 'Non, c’est toujours le docteur Moreau.', 'La secrétaire confirme le même médecin et le même cabinet.'),
  ]},
  { id: 'restaurant-allergy', title: 'Signaler une allergie au restaurant', goal: 'Comprendre une allergie et vérifier les ingrédients d’un plat.', explanation: ['Écoutez l’allergie signalée et la réponse du personnel sur la préparation du plat.'], dialogue: [['Client', 'Je suis allergique aux noix. Est-ce qu’il y en a dans la sauce ?'], ['Serveur', 'Je vais vérifier avec la cuisine.'], ['Client', 'Merci, c’est important, même une petite quantité pose problème.'], ['Serveur', 'La sauce contient des noix. Nous pouvons vous proposer le poisson grillé sans sauce.'], ['Client', 'Est-ce qu’il est préparé séparément ?'], ['Serveur', 'Oui, je vais le préciser à la cuisine.']], questions: [
    Q('À quoi le client est-il allergique ?', ['Aux noix.', 'Au poisson.', 'Au lait.'], 'Aux noix.', 'Le client précise qu’il est allergique aux noix.'),
    Q('Que contient la sauce ?', ['Des noix.', 'Du fromage.', 'Du citron uniquement.'], 'Des noix.', 'Le serveur vérifie et confirme la présence de noix.'),
    Q('Quelle solution est proposée ?', ['Du poisson grillé sans sauce.', 'Une salade avec la sauce.', 'Un dessert aux noix.'], 'Du poisson grillé sans sauce.', 'Le serveur propose une option sans sauce.'),
    Q('Que va préciser le serveur ?', ['La préparation séparée du plat.', 'Le prix du taxi.', 'L’heure de fermeture du musée.'], 'La préparation séparée du plat.', 'Il indique qu’il le précisera à la cuisine.'),
  ]},
]);

appendListeningLessons('b1-communication', [
  { id: 'public-consultation', title: 'Une consultation publique', goal: 'Suivre une proposition d’aménagement et les réserves des habitants.', explanation: ['Repérez le calendrier de consultation et la modification proposée par les habitants.'], dialogue: [['Urbaniste', 'La ville propose de piétonniser cette rue à partir de septembre.'], ['Habitante', 'L’idée est intéressante, mais les personnes à mobilité réduite doivent pouvoir accéder aux commerces.'], ['Urbaniste', 'Nous étudions un accès réservé aux véhicules autorisés.'], ['Habitante', 'Pourrait-on aussi prévoir des bancs ?'], ['Urbaniste', 'Oui, les propositions sont ouvertes jusqu’au 30 juin.'], ['Habitante', 'Je vais transmettre les besoins de l’association.']], questions: [
    Q('Quand la piétonnisation doit-elle commencer ?', ['En septembre.', 'En juin.', 'En décembre.'], 'En septembre.', 'L’urbaniste annonce un début en septembre.'),
    Q('Quelle difficulté l’habitante mentionne-t-elle ?', ['L’accès pour les personnes à mobilité réduite.', 'Le manque de trains.', 'Le prix des billets d’avion.'], 'L’accès pour les personnes à mobilité réduite.', 'Elle insiste sur l’accessibilité des commerces.'),
    Q('Quelle autre installation demande-t-elle ?', ['Des bancs.', 'Des feux d’artifice.', 'Un parking privé.'], 'Des bancs.', 'Elle demande s’il serait possible de prévoir des bancs.'),
    Q('Jusqu’à quand les propositions sont-elles ouvertes ?', ['Jusqu’au 30 juin.', 'Jusqu’au 30 septembre.', 'Jusqu’au 13 juin.'], 'Jusqu’au 30 juin.', 'La date limite annoncée est le 30 juin.'),
  ]},
  { id: 'project-budget', title: 'Réviser un budget de projet', goal: 'Comprendre un dépassement de budget et les arbitrages proposés.', explanation: ['Écoutez les postes de dépenses et les options proposées pour respecter le budget.'], dialogue: [['Directrice', 'Le devis dépasse notre budget de 12 %.'], ['Chargé de projet', 'La location de la salle coûte plus cher que prévu.'], ['Directrice', 'Peut-on réduire le coût du matériel sans nuire à la qualité ?'], ['Chargé de projet', 'Oui, le fournisseur propose une remise si nous commandons cette semaine.'], ['Directrice', 'Quel serait le nouveau montant ?'], ['Chargé de projet', 'Il resterait 3 % au-dessus du budget initial.']], questions: [
    Q('De combien le devis dépasse-t-il le budget ?', ['12 %.', '3 %.', '20 %.'], '12 %.', 'La directrice annonce un dépassement de 12 %.'),
    Q('Quel poste coûte plus cher que prévu ?', ['La location de la salle.', 'Le transport des participants.', 'La traduction des documents.'], 'La location de la salle.', 'Le chargé de projet identifie la location de la salle.'),
    Q('Quelle remise le fournisseur propose-t-il ?', ['Une remise si la commande est passée cette semaine.', 'Une remise automatique l’an prochain.', 'Aucune remise.'], 'Une remise si la commande est passée cette semaine.', 'La remise dépend d’une commande rapide.'),
    Q('Après la remise, quel dépassement resterait-il ?', ['3 %.', '12 %.', '0 %.'], '3 %.', 'Le nouveau montant dépasserait encore le budget initial de 3 %.'),
  ]},
  { id: 'press-interview', title: 'Une interview à la radio', goal: 'Repérer les faits principaux et l’objectif de l’interviewée.', explanation: ['Distinguez le fait annoncé, l’objectif de la campagne et la date de l’événement.'], dialogue: [['Journaliste', 'Votre association lance une campagne samedi. Quel est son objectif ?'], ['Invitée', 'Nous voulons encourager les habitants à réparer plutôt qu’à jeter.'], ['Journaliste', 'Vous proposerez des ateliers ?'], ['Invitée', 'Oui, des bénévoles montreront comment réparer de petits appareils.'], ['Journaliste', 'Où aura lieu la rencontre ?'], ['Invitée', 'À la maison de quartier, de dix heures à seize heures.']], questions: [
    Q('Quel est l’objectif de la campagne ?', ['Encourager la réparation plutôt que le jet.', 'Vendre de nouveaux appareils.', 'Collecter des billets de train.'], 'Encourager la réparation plutôt que le jet.', 'L’association veut inciter à réparer les objets.'),
    Q('Que feront les bénévoles ?', ['Montrer comment réparer de petits appareils.', 'Distribuer des ordinateurs neufs.', 'Réparer des voitures sur la route.'], 'Montrer comment réparer de petits appareils.', 'Ils animeront des ateliers pratiques.'),
    Q('Où se déroule la rencontre ?', ['À la maison de quartier.', 'À la mairie centrale.', 'À la gare.'], 'À la maison de quartier.', 'L’invitée donne ce lieu précis.'),
    Q('Pendant quelles heures ?', ['De 10 h à 16 h.', 'De 9 h à 12 h.', 'De 16 h à 22 h.'], 'De 10 h à 16 h.', 'La rencontre dure de dix heures à seize heures.'),
  ]},
  { id: 'mediation', title: 'Trouver un compromis entre collègues', goal: 'Comprendre les besoins opposés et la solution négociée.', explanation: ['Écoutez les contraintes des deux personnes et repérez le compromis retenu.'], dialogue: [['Ariane', 'J’aurais besoin d’une salle calme pour passer des appels.'], ['Benoît', 'Je l’utilise le matin pour recevoir les fournisseurs.'], ['Ariane', 'Et si je la réservais après quatorze heures ?'], ['Benoît', 'Cela me conviendrait, sauf le jeudi.'], ['Ariane', 'D’accord, je réserverai lundi, mardi et vendredi après-midi.'], ['Benoît', 'Parfait, je garde les matinées et le jeudi.']], questions: [
    Q('Pourquoi Ariane veut-elle la salle ?', ['Pour passer des appels au calme.', 'Pour ranger des fournitures.', 'Pour organiser un déjeuner.'], 'Pour passer des appels au calme.', 'Ariane a besoin d’un espace calme pour téléphoner.'),
    Q('Quand Benoît utilise-t-il la salle ?', ['Le matin.', 'Tous les soirs.', 'Le jeudi uniquement.'], 'Le matin.', 'Benoît reçoit les fournisseurs le matin.'),
    Q('Quel compromis choisissent-ils ?', ['Ariane la réserve certains après-midi.', 'Ariane la garde toute la semaine.', 'Benoît ne l’utilise plus.'], 'Ariane la réserve certains après-midi.', 'Ils répartissent les créneaux entre matinées et après-midi.'),
    Q('Quel jour Ariane ne réserve-t-elle pas ?', ['Jeudi.', 'Lundi.', 'Vendredi.'], 'Jeudi.', 'Le jeudi reste réservé à Benoît.'),
  ]},
  { id: 'conference-registration', title: 'S’inscrire à une conférence', goal: 'Comprendre le programme, l’inscription et les documents à apporter.', explanation: ['Repérez la date limite d’inscription et les horaires de l’événement.'], dialogue: [['Organisatrice', 'La conférence aura lieu le 12 octobre, de neuf heures à seize heures.'], ['Participant', 'Est-ce que l’inscription est encore possible ?'], ['Organisatrice', 'Oui, jusqu’au 30 septembre. Il reste quelques places.'], ['Participant', 'Le déjeuner est-il compris ?'], ['Organisatrice', 'Non, mais plusieurs restaurants se trouvent près du centre.'], ['Participant', 'Dois-je imprimer mon billet ?'], ['Organisatrice', 'Un billet numérique sur votre téléphone suffit.']], questions: [
    Q('Quand a lieu la conférence ?', ['Le 12 octobre.', 'Le 30 septembre.', 'Le 12 septembre.'], 'Le 12 octobre.', 'L’organisatrice donne la date du 12 octobre.'),
    Q('Jusqu’à quand peut-on s’inscrire ?', ['Jusqu’au 30 septembre.', 'Jusqu’au 12 octobre.', 'Jusqu’au 30 octobre.'], 'Jusqu’au 30 septembre.', 'La date limite d’inscription est le 30 septembre.'),
    Q('Le déjeuner est-il compris ?', ['Non.', 'Oui, pour tous.', 'Uniquement pour les organisateurs.'], 'Non.', 'L’organisatrice précise que le déjeuner n’est pas inclus.'),
    Q('Quel format de billet suffit ?', ['Un billet numérique.', 'Une lettre imprimée obligatoire.', 'Une carte de transport.'], 'Un billet numérique.', 'Un billet sur téléphone est accepté.'),
  ]},
  { id: 'repair-quote', title: 'Comparer des devis de réparation', goal: 'Comprendre les délais, les prix et les garanties proposées.', explanation: ['Écoutez les différences entre deux devis et les critères de choix.'], dialogue: [['Cliente', 'J’ai reçu deux devis pour réparer mon ordinateur.'], ['Technicien', 'Le premier coûte 180 euros avec une garantie de six mois.'], ['Cliente', 'Et le second ?'], ['Technicien', '220 euros, mais la réparation est garantie deux ans.'], ['Cliente', 'Le délai est-il le même ?'], ['Technicien', 'Le premier prend trois jours ; le second, une semaine.']], questions: [
    Q('Quel est le prix du premier devis ?', ['180 euros.', '220 euros.', '280 euros.'], '180 euros.', 'Le technicien donne 180 euros pour le premier devis.'),
    Q('Quelle garantie propose le second devis ?', ['Deux ans.', 'Six mois.', 'Trois ans.'], 'Deux ans.', 'La réparation du second devis est garantie deux ans.'),
    Q('Quel devis est le plus rapide ?', ['Le premier.', 'Le second.', 'Les deux ont le même délai.'], 'Le premier.', 'Trois jours est plus court qu’une semaine.'),
    Q('Quel critère distingue surtout le second devis ?', ['Une garantie plus longue.', 'Un prix plus bas.', 'Une réparation immédiate.'], 'Une garantie plus longue.', 'Le second est plus cher mais offre deux ans de garantie.'),
  ]},
  { id: 'community-garden', title: 'Lancer un jardin partagé', goal: 'Comprendre les étapes, les participants et les besoins matériels.', explanation: ['Repérez la date de la réunion, les participants attendus et les premières actions.'], dialogue: [['Nora', 'La mairie nous prête le terrain derrière l’école.'], ['Malik', 'C’est une bonne nouvelle. Quand peut-on commencer ?'], ['Nora', 'Après la réunion de samedi avec les habitants.'], ['Malik', 'Il faudra acheter de la terre et des outils.'], ['Nora', 'L’association peut financer les graines, mais nous devons demander un devis pour les outils.'], ['Malik', 'Je m’en occupe et je prépare une liste des bénévoles.']], questions: [
    Q('Où se trouve le terrain ?', ['Derrière l’école.', 'Près de la gare.', 'Devant la mairie.'], 'Derrière l’école.', 'Nora situe le terrain derrière l’école.'),
    Q('Quand peuvent-ils commencer ?', ['Après la réunion de samedi.', 'Avant de parler aux habitants.', 'Le mois prochain uniquement.'], 'Après la réunion de samedi.', 'Le début est prévu après la réunion avec les habitants.'),
    Q('Que l’association peut-elle financer ?', ['Les graines.', 'Tous les outils.', 'Le terrain.'], 'Les graines.', 'Nora précise que l’association finance les graines.'),
    Q('Que va faire Malik ?', ['Demander un devis et préparer une liste.', 'Acheter seul tout le matériel.', 'Annuler la réunion.'], 'Demander un devis et préparer une liste.', 'Il propose de s’occuper du devis et des bénévoles.'),
  ]},
  { id: 'schedule-conflict', title: 'Gérer un conflit d’horaires', goal: 'Suivre un changement de planning et confirmer les disponibilités.', explanation: ['Écoutez l’obstacle, les créneaux possibles et la décision finale.'], dialogue: [['Responsable', 'La formation est prévue mercredi à quinze heures.'], ['Employée', 'Je suis déjà en rendez-vous client à cette heure-là.'], ['Responsable', 'Nous pouvons la déplacer à jeudi matin ou vendredi après-midi.'], ['Employée', 'Jeudi matin, je suis libre après dix heures.'], ['Responsable', 'Alors, nous commencerons à dix heures trente.'], ['Employée', 'Parfait, je vais prévenir mon équipe.']], questions: [
    Q('Quand la formation était-elle prévue ?', ['Mercredi à quinze heures.', 'Jeudi à dix heures.', 'Vendredi matin.'], 'Mercredi à quinze heures.', 'C’est l’horaire initial donné par le responsable.'),
    Q('Pourquoi l’employée n’est-elle pas disponible ?', ['Elle a un rendez-vous client.', 'Elle est en congé.', 'Elle suit déjà la formation.'], 'Elle a un rendez-vous client.', 'Elle signale un rendez-vous à cette heure-là.'),
    Q('Quel horaire choisissent-ils ?', ['Jeudi à dix heures trente.', 'Jeudi à neuf heures.', 'Vendredi à quinze heures.'], 'Jeudi à dix heures trente.', 'Ils fixent le début à 10 h 30 le jeudi.'),
    Q('Qui l’employée va-t-elle prévenir ?', ['Son équipe.', 'Les clients du vendredi.', 'La mairie.'], 'Son équipe.', 'Elle dit qu’elle informera son équipe.'),
  ]},
  { id: 'choose-a-supplier', title: 'Choisir un fournisseur', goal: 'Comparer le prix, les délais et l’impact d’une offre.', explanation: ['Écoutez les critères de comparaison et la raison du choix final.'], dialogue: [['Acheteuse', 'Le fournisseur A livre en deux jours et coûte 950 euros.'], ['Collègue', 'Le fournisseur B demande 900 euros, mais il lui faut une semaine.'], ['Acheteuse', 'Avons-nous une date limite ?'], ['Collègue', 'Oui, le matériel doit être installé vendredi prochain.'], ['Acheteuse', 'Alors, choisissons A. Le délai compte davantage que les 50 euros.'], ['Collègue', 'Je confirme la commande aujourd’hui.']], questions: [
    Q('Combien coûte l’offre A ?', ['950 euros.', '900 euros.', '50 euros.'], '950 euros.', 'L’acheteuse annonce 950 euros pour le fournisseur A.'),
    Q('Combien coûte l’offre B ?', ['900 euros.', '950 euros.', '1 050 euros.'], '900 euros.', 'Le fournisseur B coûte 900 euros.'),
    Q('Pourquoi choisissent-ils A ?', ['Le délai de livraison est plus court.', 'Le prix est plus bas.', 'Le fournisseur B a refusé.'], 'Le délai de livraison est plus court.', 'Le matériel doit être installé rapidement.'),
    Q('Quand le matériel doit-il être installé ?', ['Vendredi prochain.', 'Dans deux semaines.', 'Aujourd’hui.'], 'Vendredi prochain.', 'La date limite est vendredi prochain.'),
  ]},
]);

appendExpansionLessons('a2-grammar', [
  { id: 'time-expressions', title: 'Pratique extra · Depuis, pendant et il y a', goal: 'Distinguer une durée en cours, une durée terminée et un moment passé.', explanation: ['Depuis indique qu’une situation a commencé dans le passé et continue ; pendant indique une durée complète.', 'Il y a situe un événement avant le moment présent : « Il est parti il y a deux heures ».'], questions: [
    Q('Elle habite ici ___ trois ans et elle y habite encore.', ['depuis', 'pendant', 'il y a'], 'depuis', 'La situation a commencé il y a trois ans et continue.'),
    Q('Nous avons visité le musée ___ deux heures, puis nous sommes partis.', ['pendant', 'depuis', 'il y a'], 'pendant', 'La visite a une durée terminée : pendant deux heures.'),
    Q('Il a téléphoné ___ une heure.', ['il y a', 'depuis', 'pendant'], 'il y a', '« Il y a une heure » situe l’appel dans le passé.'),
    Q('Complétez : J’attends le bus ___ vingt minutes.', ['depuis', 'pendant', 'il y a'], 'depuis', 'L’attente a commencé il y a vingt minutes et continue.'),
  ]},
]);

appendExpansionLessons('b1-vocabulary', [
  { id: 'work-and-economy', title: 'Pratique extra · Travail et économie', goal: 'Comprendre le vocabulaire d’un contrat, d’un salaire et d’une entreprise.', explanation: ['Un salaire rémunère un travail ; un contrat précise les conditions d’emploi.', 'Une entreprise peut embaucher, former ou promouvoir des salariés.'], questions: [
    Q('Que désigne un salaire ?', ['La rémunération d’un travail.', 'Le lieu où l’on déjeune.', 'La durée d’un trajet.'], 'La rémunération d’un travail.', 'Le salaire est la somme versée en échange du travail.'),
    Q('Quel document précise les conditions d’emploi ?', ['Un contrat de travail.', 'Un plan de métro.', 'Un menu.'], 'Un contrat de travail.', 'Le contrat définit les conditions de la relation professionnelle.'),
    Q('Une entreprise qui recrute peut…', ['embaucher un salarié.', 'annuler une rivière.', 'réparer un adjectif.'], 'embaucher un salarié.', 'Embaucher signifie recruter une personne pour travailler.'),
    Q('Une promotion professionnelle est généralement…', ['une évolution vers un poste supérieur.', 'une réduction du prix du pain.', 'un jour de congé obligatoire.'], 'une évolution vers un poste supérieur.', 'La promotion correspond souvent à une progression de poste ou de responsabilités.'),
  ]},
  { id: 'environment-terms', title: 'Pratique extra · Environnement et ressources', goal: 'Employer avec précision le vocabulaire des ressources et de la pollution.', explanation: ['Une ressource renouvelable peut se reconstituer naturellement ; une ressource épuisable existe en quantité limitée.', 'Réduire les émissions et préserver les écosystèmes sont des objectifs environnementaux.'], questions: [
    Q('Une ressource renouvelable peut…', ['se reconstituer naturellement.', 'être utilisée une seule fois sans remplacement.', 'se transformer en salaire.'], 'se reconstituer naturellement.', 'Renouvelable signifie que la ressource peut se reconstituer.'),
    Q('Les émissions désignent ici…', ['des substances rejetées dans l’air.', 'des horaires de train.', 'des opinions politiques uniquement.'], 'des substances rejetées dans l’air.', 'Les émissions polluantes sont rejetées dans l’atmosphère.'),
    Q('Préserver un écosystème signifie…', ['protéger son équilibre naturel.', 'le remplacer par un parking.', 'y jeter davantage de déchets.'], 'protéger son équilibre naturel.', 'Préserver signifie protéger et maintenir.'),
    Q('Quel geste réduit le gaspillage ?', ['Réparer un objet avant de le remplacer.', 'Jeter un objet qui fonctionne.', 'Laisser couler l’eau inutilement.'], 'Réparer un objet avant de le remplacer.', 'Réparer prolonge la durée de vie de l’objet.'),
  ]},
  { id: 'society-and-citizenship', title: 'Pratique extra · Société et citoyenneté', goal: 'Comprendre des notions de participation, de droits et de services publics.', explanation: ['Un citoyen peut participer à la vie collective et bénéficier de droits et de services.', 'Une association réunit des personnes autour d’un objectif commun.'], questions: [
    Q('Une association est…', ['un groupe organisé autour d’un objectif commun.', 'un ticket de transport.', 'un bâtiment sans activité.'], 'un groupe organisé autour d’un objectif commun.', 'Les membres d’une association poursuivent souvent un objectif commun.'),
    Q('Participer à une consultation publique permet de…', ['donner son avis sur une décision collective.', 'acheter un billet moins cher.', 'éviter toutes les règles.'], 'donner son avis sur une décision collective.', 'Une consultation recueille les opinions des personnes concernées.'),
    Q('Un service public est organisé principalement pour…', ['répondre à des besoins collectifs.', 'vendre un seul produit de luxe.', 'remplacer les familles.'], 'répondre à des besoins collectifs.', 'Les services publics répondent à des besoins de la population.'),
    Q('Un droit est…', ['une possibilité ou protection reconnue par la loi.', 'une obligation de payer un café.', 'un synonyme de quartier.'], 'une possibilité ou protection reconnue par la loi.', 'Un droit est reconnu et protégé par des règles juridiques.'),
  ]},
  { id: 'culture-and-art', title: 'Pratique extra · Arts et culture', goal: 'Décrire une œuvre, une exposition et une réaction esthétique.', explanation: ['Une œuvre peut être exposée, interprétée ou restaurée ; un critique analyse sa forme et son sens.', 'On peut exprimer une réaction avec « l’œuvre m’a surpris » ou « j’ai été touché par… ».'], questions: [
    Q('Qui analyse une œuvre dans un article spécialisé ?', ['Un critique.', 'Un passager.', 'Un plombier uniquement.'], 'Un critique.', 'Un critique commente et analyse des œuvres.'),
    Q('Restaurer une œuvre signifie…', ['la réparer et préserver son état.', 'la vendre au hasard.', 'la décrire sans la regarder.'], 'la réparer et préserver son état.', 'La restauration vise à conserver une œuvre.'),
    Q('Quelle phrase exprime une réaction personnelle ?', ['Cette pièce m’a profondément touché.', 'La pièce pèse cinq kilos.', 'La pièce ferme à midi.'], 'Cette pièce m’a profondément touché.', 'La phrase exprime l’effet émotionnel de l’œuvre.'),
    Q('Une exposition présente généralement…', ['des œuvres ou des objets au public.', 'des factures uniquement.', 'des horaires de bus.'], 'des œuvres ou des objets au public.', 'Une exposition donne à voir des œuvres ou des objets.'),
  ]},
  { id: 'idioms-and-metaphors', title: 'Pratique extra · Expressions imagées', goal: 'Comprendre le sens figuré d’expressions fréquentes.', explanation: ['Une expression imagée a un sens qui ne se déduit pas toujours mot à mot.', 'Le contexte aide à distinguer le sens littéral du sens figuré.'], questions: [
    Q('« Donner un coup de main » signifie…', ['aider quelqu’un.', 'frapper une personne.', 'mesurer sa main.'], 'aider quelqu’un.', 'L’expression signifie apporter de l’aide.'),
    Q('« Avoir la tête dans les nuages » décrit quelqu’un qui…', ['est distrait ou rêveur.', 'pilote un avion.', 'a froid.'], 'est distrait ou rêveur.', 'Au sens figuré, l’expression décrit une personne rêveuse.'),
    Q('« Mettre les pieds dans le plat » signifie…', ['aborder maladroitement un sujet délicat.', 'cuisiner sans chaussures.', 'arriver en retard au restaurant.'], 'aborder maladroitement un sujet délicat.', 'L’expression signifie parler d’un sujet sensible sans précaution.'),
    Q('Pour comprendre une expression inconnue, il faut d’abord…', ['observer le contexte.', 'traduire chaque mot littéralement.', 'ignorer la phrase entière.'], 'observer le contexte.', 'Le contexte aide à interpréter le sens figuré.'),
  ]},
  { id: 'formal-collocations', title: 'Pratique extra · Collocations formelles', goal: 'Associer les verbes aux noms dans des formulations professionnelles.', explanation: ['Certaines associations sont conventionnelles : prendre une décision, mener une enquête, déposer une candidature.', 'Apprendre les mots en groupes améliore la précision et la fluidité.'], questions: [
    Q('On ___ une décision.', ['prend', 'fait de', 'joue'], 'prend', 'La collocation correcte est « prendre une décision ».'),
    Q('On ___ une enquête.', ['mène', 'porte', 'dort'], 'mène', 'On dit « mener une enquête ».'),
    Q('On ___ sa candidature à un poste.', ['dépose', 'conduit', 'plante'], 'dépose', 'La collocation usuelle est « déposer sa candidature ».'),
    Q('Laquelle est une collocation naturelle ?', ['Mettre en œuvre un projet.', 'Manger en œuvre un projet.', 'Dormir une décision.'], 'Mettre en œuvre un projet.', '« Mettre en œuvre » signifie réaliser ou appliquer.'),
  ]},
  { id: 'quantities-trends', title: 'Pratique extra · Chiffres et tendances', goal: 'Décrire une hausse, une baisse et une proportion.', explanation: ['Augmenter et diminuer décrivent une évolution ; stable indique l’absence de changement important.', 'Une proportion peut être exprimée en pourcentage ou en fraction.'], questions: [
    Q('Si le prix passe de 10 à 12 euros, il…', ['augmente.', 'diminue.', 'reste stable.'], 'augmente.', 'Le prix devient plus élevé.'),
    Q('Un chiffre qui ne change pas reste…', ['stable.', 'croissant.', 'invisible.'], 'stable.', 'Stable indique qu’il n’y a pas de variation notable.'),
    Q('25 % correspond à…', ['un quart.', 'la moitié.', 'trois quarts.'], 'un quart.', 'Un quart représente 25 % d’un tout.'),
    Q('Si la fréquentation passe de 500 à 300 personnes, elle…', ['diminue.', 'augmente.', 'double.'], 'diminue.', 'Le nombre de personnes est devenu inférieur.'),
  ]},
  { id: 'precision-and-register', title: 'Pratique extra · Précision et registre', goal: 'Remplacer un mot vague par une formulation plus précise.', explanation: ['Dans un texte soigné, choisissez un verbe précis et évitez les répétitions inutiles.', 'Un terme précis réduit les ambiguïtés et rend l’argument plus crédible.'], questions: [
    Q('Quel verbe est le plus précis pour « faire une enquête » ?', ['Mener une enquête.', 'Faire une chose.', 'Avoir une enquête.'], 'Mener une enquête.', '« Mener » est le verbe usuel et précis avec enquête.'),
    Q('Quel mot est plus précis que « chose » dans « un appareil pour mesurer la température » ?', ['Un thermomètre.', 'Un objet.', 'Un endroit.'], 'Un thermomètre.', 'Le terme désigne précisément l’instrument de mesure.'),
    Q('Dans un rapport, quelle formulation est la plus neutre ?', ['Les données indiquent une hausse de 8 %.', 'C’est énorme et incroyable.', 'Les chiffres sont nuls.'], 'Les données indiquent une hausse de 8 %.', 'La formulation expose un résultat mesurable sans jugement familier.'),
    Q('Pour éviter une répétition, on peut…', ['employer un synonyme adapté.', 'supprimer le sens de la phrase.', 'remplacer chaque mot par « truc ».'], 'employer un synonyme adapté.', 'Un synonyme convient s’il conserve le sens et le registre.'),
  ]},
]);

appendExpansionLessons('b1-grammar', [
  { id: 'indicatif-vs-subjunctive', title: 'Pratique extra · Indicatif ou subjonctif ?', goal: 'Choisir le mode après une certitude, un souhait ou une nécessité.', explanation: ['La certitude est souvent suivie de l’indicatif ; le souhait, le doute et la nécessité appellent fréquemment le subjonctif.', 'Le choix du mode dépend de l’expression qui introduit la proposition.'], questions: [
    Q('Je sais qu’il ___ raison. (avoir)', ['a', 'ait', 'aura hier'], 'a', 'Savoir exprime une certitude et se construit avec l’indicatif.'),
    Q('Je doute qu’elle ___ la réponse. (connaître)', ['connaisse', 'connaît', 'connaîtra'], 'connaisse', 'Le doute appelle le subjonctif.'),
    Q('Il est certain qu’ils ___ demain. (venir)', ['viendront', 'viennent hier', 'viennent que'], 'viendront', 'La certitude est suivie de l’indicatif au futur.'),
    Q('Nous voulons que vous ___ avec nous. (être)', ['soyez', 'êtes', 'serez'], 'soyez', 'La volonté introduite par que appelle le subjonctif.'),
  ]},
  { id: 'conditionnel-politeness', title: 'Pratique extra · Le conditionnel de politesse', goal: 'Formuler une demande ou une suggestion avec tact.', explanation: ['Le conditionnel rend souvent une demande moins directe : « Pourriez-vous m’aider ? ».', 'Il sert aussi à faire une suggestion : « On pourrait reporter la réunion ».'], questions: [
    Q('Quelle demande est la plus polie ?', ['Pourriez-vous m’envoyer le document ?', 'Envoyez-moi ça immédiatement.', 'Vous m’envoyez hier ?'], 'Pourriez-vous m’envoyer le document ?', 'Le conditionnel atténue la demande.'),
    Q('Quelle phrase propose une solution avec tact ?', ['On pourrait déplacer la réunion.', 'On déplace tout sans prévenir.', 'La réunion est un bureau.'], 'On pourrait déplacer la réunion.', '« On pourrait » formule une suggestion.'),
    Q('Complétez : Je ___ un renseignement, s’il vous plaît.', ['voudrais', 'veux hier', 'vouloir'], 'voudrais', '« Je voudrais » est une formule polie au conditionnel.'),
    Q('Le conditionnel de politesse sert surtout à…', ['atténuer une demande.', 'donner un ordre plus agressif.', 'raconter un fait certain passé.'], 'atténuer une demande.', 'Le conditionnel rend la formulation moins directe.'),
  ]},
  { id: 'gerund', title: 'Pratique extra · Le gérondif', goal: 'Exprimer deux actions simultanées ou une manière de faire.', explanation: ['Le gérondif se forme avec en + participe présent : en parlant, en faisant, en prenant.', 'Il peut indiquer la simultanéité ou la manière : « Elle apprend en pratiquant ».'], questions: [
    Q('Il écoute un podcast ___ le déjeuner. (préparer)', ['en préparant', 'à préparer', 'préparé de'], 'en préparant', 'Le gérondif exprime deux actions simultanées.'),
    Q('Comment se forme le gérondif ?', ['en + participe présent.', 'avoir + infinitif.', 'être + futur.'], 'en + participe présent.', 'La structure du gérondif est en suivi du participe présent.'),
    Q('Elle améliore son français ___ régulièrement. (pratiquer)', ['en pratiquant', 'à pratiqué', 'pratiquerait de'], 'en pratiquant', 'Le gérondif indique la manière dont elle progresse.'),
    Q('« Il a appris en voyageant » signifie qu’il a appris…', ['pendant ses voyages.', 'avant de voyager seulement.', 'sans jamais voyager.'], 'pendant ses voyages.', 'Le gérondif peut exprimer la simultanéité.'),
  ]},
  { id: 'relative-qui-que-dont', title: 'Pratique extra · Qui, que, dont, où', goal: 'Choisir le pronom relatif selon le rôle et le complément.', explanation: ['Qui est sujet, que est complément direct, dont remplace un complément introduit par de et où renvoie souvent à un lieu ou un moment.', 'Le verbe de la proposition relative permet de vérifier la construction.'], questions: [
    Q('Le quartier ___ j’habite est calme.', ['où', 'que', 'dont'], 'où', 'Où reprend ici le lieu dans lequel on habite.'),
    Q('Le collègue ___ tu connais arrive demain.', ['que', 'qui', 'où'], 'que', 'Le collègue est COD du verbe connaître.'),
    Q('La personne ___ parle est ma sœur.', ['qui', 'que', 'dont'], 'qui', 'La personne est sujet du verbe parler.'),
    Q('Le sujet ___ nous discutons est complexe.', ['dont', 'que', 'où'], 'dont', 'On dit « discuter de quelque chose » : dont remplace de.'),
  ]},
  { id: 'si-clauses', title: 'Pratique extra · Les phrases avec si', goal: 'Distinguer une condition réelle d’une hypothèse.', explanation: ['Une condition réalisable peut employer si + présent, puis le présent ou le futur.', 'Une hypothèse imaginaire au présent emploie si + imparfait, puis le conditionnel.'], questions: [
    Q('Si tu viens demain, nous ___ ensemble. (déjeuner)', ['déjeunerons', 'déjeunerions hier', 'déjeunions déjà'], 'déjeunerons', 'Une condition réalisable au présent peut avoir une conséquence au futur.'),
    Q('Si j’avais plus de temps, je ___ davantage. (lire)', ['lirais', 'lis', 'lirai certainement'], 'lirais', 'Si + imparfait appelle ici le conditionnel présent.'),
    Q('Quelle phrase présente une condition réelle ?', ['Si le bus arrive, nous partirons.', 'Si le bus arriverait, nous partirons.', 'Si le bus était arrivé demain.'], 'Si le bus arrive, nous partirons.', 'Si + présent, puis futur, exprime une condition possible.'),
    Q('Quelle phrase exprime une situation imaginaire ?', ['Si elle habitait ici, elle viendrait souvent.', 'Si elle habite ici, elle viendra.', 'Si elle est arrivée hier, elle vient demain.'], 'Si elle habitait ici, elle viendrait souvent.', 'La structure imparfait-conditionnel présente une hypothèse.'),
  ]},
  { id: 'reported-questions', title: 'Pratique extra · Les questions indirectes', goal: 'Intégrer une question dans une phrase avec l’ordre sujet-verbe.', explanation: ['Dans une question indirecte, l’ordre est généralement sujet puis verbe : « Je voudrais savoir où vous habitez ».', 'Pour une question fermée, on emploie si ; pour une question ouverte, on conserve le mot interrogatif.'], questions: [
    Q('Je voudrais savoir ___ vous arrivez.', ['quand', 'est-ce que quand', 'quand est-ce que'], 'quand', 'Le mot interrogatif introduit directement la question indirecte.'),
    Q('Elle demande ___ le magasin est ouvert.', ['si', 'que', 'dont'], 'si', 'Une question fermée devient une question indirecte avec si.'),
    Q('Quelle phrase a l’ordre correct ?', ['Je ne sais pas où il habite.', 'Je ne sais pas où habite-t-il.', 'Je ne sais pas où est-ce qu’il habite-t-il.'], 'Je ne sais pas où il habite.', 'La question indirecte conserve l’ordre sujet-verbe.'),
    Q('Il demande ___ nous avons réservé.', ['si', 'qui est-ce que', 'dont que'], 'si', 'La question porte sur oui ou non : on utilise si.'),
  ]},
  { id: 'reported-tense-sequence', title: 'Pratique extra · La concordance des temps', goal: 'Adapter le temps dans un discours rapporté au passé.', explanation: ['Après un verbe introducteur au passé, le présent devient souvent imparfait et le futur devient conditionnel.', 'Le choix dépend du moment où l’on rapporte les paroles.'], questions: [
    Q('Il a dit : « Je suis fatigué. » → Il a dit qu’il ___ fatigué.', ['était', 'est demain', 'soit'], 'était', 'Le présent devient généralement imparfait après un verbe introducteur au passé.'),
    Q('Elle a dit : « Je partirai lundi. » → Elle a dit qu’elle ___ lundi.', ['partirait', 'partira hier', 'partirait hier'], 'partirait', 'Le futur devient généralement conditionnel dans le discours rapporté au passé.'),
    Q('Il a expliqué qu’il ___ déjà le rapport. (finir)', ['avait fini', 'a fini demain', 'finira'], 'avait fini', 'Une action antérieure peut se mettre au plus-que-parfait.'),
    Q('Quelle phrase rapporte correctement « Je viendrai » ?', ['Elle a dit qu’elle viendrait.', 'Elle a dit qu’elle viendra hier.', 'Elle dit qu’elle viendrait demain hier.'], 'Elle a dit qu’elle viendrait.', 'Le futur devient conditionnel après « elle a dit ».'),
  ]},
]);

for (const bookId of ['a1-communication', 'a2-communication', 'b1-communication']) {
  const course = [...window.eduardingoCourses].reverse().find((item) => item.bookId === bookId);
  if (!course) throw new Error(`Le cours ${bookId} est introuvable pour afficher ses dialogues.`);
  const dialogueCount = course.lessons.filter((lesson) => lesson.dialogue).length;
  course.description += ` ${dialogueCount} dialogues audio en français, avec transcription facultative.`;
}
