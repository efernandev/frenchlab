window.eduardingoCourses = window.eduardingoCourses || [];

const communicationChoice = (prompt, answer, wrongAnswers, explanation) => ({
  type: 'choice',
  prompt,
  choices: [answer, ...wrongAnswers],
  answer,
  explanation,
});

const communicationText = (prompt, answer, explanation) => ({
  type: 'text',
  prompt,
  answer,
  explanation,
});

const communicationUnits = [
  {
    start: 8, end: 11, title: 'Faire le marché',
    goal: 'Acheter des produits frais, préciser une quantité et demander conseil.',
    explanation: [
      'Au marché, nommez le produit puis précisez la quantité : « un kilo de pommes », « douze tranches » ou « un beau morceau ». Pour demander conseil, dites « Qu’est-ce que vous me conseillez ? ».',
      '« Il me faut » exprime un besoin ; « il me faudrait » ou « je voudrais » rendent la demande plus courtoise. « En » reprend une quantité déjà mentionnée : « Des pommes ? Il m’en faut un kilo. »',
    ],
    questions: [
      communicationChoice('Au marché, quelle demande est la plus courtoise ?', 'Il me faudrait un kilo de poires, s’il vous plaît.', ['Donne les poires.', 'Je poires un kilo.'], 'Il me faudrait est une demande atténuée, et s’il vous plaît marque la politesse.'),
      communicationText('Complétez : Pour la soupe, il ___ trois carottes. (besoin poli)', 'me faudrait', 'Il me faudrait présente le besoin avec le conditionnel, plus courtois que il me faut.'),
      communicationChoice('Vous avez déjà parlé des tomates. Quelle phrase reprend leur quantité ?', 'Il m’en faudrait six.', ['Je leur faudrait six.', 'Il me faut six à.'], 'En remplace le nom déjà mentionné après une indication de quantité.'),
    ],
  },
  {
    start: 12, end: 15, title: 'Passer une commande',
    goal: 'Commander un produit ou un repas et préciser les détails utiles.',
    explanation: [
      'Pour commander sans brusquer l’interlocuteur, utilisez « J’aimerais commander… », « Je vais prendre… » ou « Je voudrais… ». Précisez le nombre, la variété ou le moment souhaité.',
      'Au restaurant, posez une question ciblée sur la composition ou l’accompagnement, puis confirmez votre choix. Une courte formule de politesse rend l’échange naturel.',
    ],
    questions: [
      communicationChoice('À la pâtisserie, quelle phrase commande clairement plusieurs parts ?', 'Je vais prendre trois parts de tarte aux pommes, s’il vous plaît.', ['Apportez les parts tout de suite !', 'Je prendrai tarte hier.'], 'Je vais prendre annonce un choix et trois parts donne une quantité précise.'),
      communicationText('Complétez la formule de commande : J’___ commander un gâteau pour samedi.', 'aimerais', 'J’aimerais commander est une façon polie de formuler une commande.'),
      communicationChoice('Au restaurant, vous voulez connaître la garniture. Que demandez-vous ?', 'Le plat est servi avec quoi ?', ['Le plat coûte quelle heure ?', 'Vous servez le plat hier ?'], 'Avec quoi demande la composition ou l’accompagnement du plat.'),
    ],
  },
  {
    start: 16, end: 19, title: 'Parler des prix',
    goal: 'Demander un prix, comprendre un montant et comparer des achats.',
    explanation: [
      'Pour demander le prix, dites « Ça coûte combien ? », « C’est à combien ? » ou « Je vous dois combien ? ». Le vendeur peut répondre avec un prix total ou un prix à l’unité.',
      'Pour régler, on peut préciser le moyen de paiement et demander la monnaie. « Ce n’est pas donné » signifie que le prix paraît élevé ; « c’est donné » signifie qu’il est très bas.',
    ],
    questions: [
      communicationChoice('Dans une boutique, quelle question porte sur le prix ?', 'Combien coûte ce carnet ?', ['Combien dure ce carnet ?', 'Où habite ce carnet ?'], 'Combien coûte sert à demander le prix d’un objet.'),
      communicationText('Complétez : Je vous ___ combien ?', 'dois', '« Je vous dois combien ? » demande le montant à payer.'),
      communicationChoice('Un objet coûte beaucoup plus que prévu. Quelle réaction convient ?', 'Ce n’est pas donné !', ['C’est à l’heure !', 'Ça se trouve au fond.'], 'Ce n’est pas donné exprime que le prix est élevé.'),
    ],
  },
  {
    start: 20, end: 21, title: 'Mesures et quantités',
    goal: 'Choisir une quantité ou une dimension adaptée à un besoin.',
    explanation: [
      'Les quantités s’expriment avec une unité : un mètre de tissu, deux pots de peinture, une couche de produit. Vérifiez aussi la largeur, la longueur ou le volume.',
      'Pour éviter une erreur, demandez la quantité nécessaire et reformulez les caractéristiques du produit avant de l’acheter.',
    ],
    questions: [
      communicationChoice('Pour acheter de la peinture, quelle quantité est formulée correctement ?', 'Deux pots de peinture.', ['Deux peintures pot.', 'Deux pots à peindre.'], 'On dit deux pots de peinture : l’unité précède le nom de la matière.'),
      communicationText('Complétez : Il me faut un ___ de tissu. (unité de longueur)', 'mètre', 'Le mètre est une unité de longueur pour mesurer le tissu.'),
      communicationChoice('Vous vérifiez une pièce de tissu. Quelle question est utile ?', 'Elle fait quelle largeur ?', ['Elle fait quel goût ?', 'Elle arrive quelle heure ?'], 'La largeur est une dimension pertinente pour choisir du tissu.'),
    ],
  },
  {
    start: 22, end: 23, title: 'Modifier une réservation',
    goal: 'Changer une réservation et préciser les nouvelles conditions.',
    explanation: [
      'Pour modifier une réservation, indiquez d’abord le nom associé, puis ce qui change : la date, l’heure, le nombre de personnes ou le service demandé.',
      'Demandez confirmation de la nouvelle option. Des formules comme « Serait-il possible de… ? » ou « Je souhaiterais déplacer… » restent courtoises.',
    ],
    questions: [
      communicationChoice('Vous devez changer la date d’une table. Quelle demande est adaptée ?', 'Serait-il possible de déplacer la réservation à vendredi ?', ['Déplacez-la, je ne dis pas pourquoi.', 'La réservation est partie vendredi.'], 'La demande précise le changement et utilise une formule polie.'),
      communicationText('Complétez : Je souhaiterais ___ ma réservation à samedi. (changer)', 'déplacer', 'Déplacer convient lorsqu’on change la date ou l’heure d’une réservation.'),
      communicationChoice('Quelle information aide à retrouver une réservation ?', 'Le nom auquel elle a été faite.', ['La couleur des rideaux.', 'Le dernier repas du client.'], 'Le nom permet au personnel de retrouver le dossier de réservation.'),
    ],
  },
  {
    start: 24, end: 25, title: 'À la banque',
    goal: 'Expliquer un besoin bancaire et demander les conditions d’un service.',
    explanation: [
      'À la banque, exposez simplement votre situation puis nommez le service souhaité : déposer une somme, ouvrir un compte ou placer une épargne.',
      'Avant de choisir, renseignez-vous sur les frais, la durée et les conditions. « Je voudrais savoir si… » permet d’introduire une question précise.',
    ],
    questions: [
      communicationChoice('Vous souhaitez connaître les frais d’un service bancaire. Que demandez-vous ?', 'Quels frais sont associés à ce service ?', ['Quel est le goût de ce service ?', 'À quelle couleur est ce service ?'], 'Les frais sont une information pertinente pour un service bancaire.'),
      communicationText('Complétez : Je voudrais ___ un compte épargne. (créer)', 'ouvrir', 'On dit ouvrir un compte bancaire.'),
      communicationChoice('Quelle phrase présente clairement votre démarche ?', 'Je souhaiterais placer une somme que j’ai reçue.', ['Je banque hier la somme.', 'La somme a téléphoné.'], 'La phrase précise le projet et la somme concernée sans détour.'),
    ],
  },
  {
    start: 26, end: 28, title: 'Échanger ou se faire rembourser',
    goal: 'Expliquer un problème d’achat et demander une solution adaptée.',
    explanation: [
      'Pour demander un échange ou un remboursement, présentez l’article, la date d’achat et le problème rencontré. Gardez un ton calme et décrivez les faits.',
      'Vérifiez les conditions de vente : certains articles soldés ou déjà utilisés peuvent être exclus d’un remboursement. Demandez quelles solutions restent possibles.',
    ],
    questions: [
      communicationChoice('Un vêtement acheté récemment est trop petit. Quelle demande est claire ?', 'Pourrais-je l’échanger contre une taille supérieure ?', ['Je veux acheter la taille hier.', 'Remboursez le vêtement que je n’ai pas acheté.'], 'La demande indique la solution recherchée et la raison de l’échange.'),
      communicationText('Complétez : Je voudrais me faire ___ cet article. (récupérer le prix payé)', 'rembourser', 'Se faire rembourser signifie récupérer l’argent payé pour l’article.'),
      communicationChoice('Que faut-il vérifier avant de demander un remboursement ?', 'Les conditions de retour du magasin.', ['L’adresse de son ancien professeur.', 'La météo du jour d’achat.'], 'Les conditions de retour déterminent les possibilités d’échange ou de remboursement.'),
    ],
  },
  {
    start: 29, end: 32, title: 'Hésiter et dire qu’on ne sait pas',
    goal: 'Exprimer une hésitation ou reconnaître qu’une information échappe.',
    explanation: [
      'Pour exprimer une hésitation, dites « J’hésite entre les deux », « Je ne sais pas trop » ou « Je ne suis pas sûr(e) ». On peut ensuite demander un avis.',
      '« Je ne sais plus » indique qu’on a oublié une information connue auparavant ; « je ne sais pas » indique qu’on ne la connaît pas.',
    ],
    questions: [
      communicationChoice('Vous n’arrivez pas à choisir entre deux options. Que dites-vous ?', 'J’hésite entre ces deux modèles.', ['Je confirme ces deux modèles.', 'Je les ai déjà rendus hier.'], 'Hésiter entre deux options signale clairement une indécision.'),
      communicationText('Complétez : J’ai oublié son prénom ; je ne m’en souviens ___ .', 'plus', 'Ne plus se souvenir signifie qu’on a perdu une information qu’on connaissait.'),
      communicationChoice('Vous avez oublié une information connue avant. Quelle phrase convient ?', 'Je ne sais plus où j’ai posé mes clés.', ['Je ne sais pas encore parler.', 'Je sais exactement où elles sont.'], 'Ne sais plus exprime l’oubli d’une information auparavant connue.'),
    ],
  },
  {
    start: 33, end: 36, title: 'Faire des comparaisons',
    goal: 'Comparer des objets ou des choix et désigner celui qui convient.',
    explanation: [
      'Pour comparer, utilisez « plus… que », « moins… que » ou « aussi… que ». L’adjectif s’accorde avec le nom décrit : cette jupe est plus longue que l’autre.',
      'Pour éviter de répéter le nom, choisissez le démonstratif adapté : celui-ci/celui-là pour un nom masculin, celle-ci/celle-là pour un nom féminin.',
    ],
    questions: [
      communicationChoice('Le second sac coûte moins cher. Quelle phrase exprime la comparaison ?', 'Ce sac est moins cher que l’autre.', ['Ce sac est moins cher à l’autre.', 'Ce sac moins cher hier.'], 'Moins… que introduit une comparaison de prix.'),
      communicationText('Complétez : Cette veste est aussi chaude ___ la bleue.', 'que', 'Aussi… que exprime une égalité dans la comparaison.'),
      communicationChoice('Vous désignez une jupe proche de vous. Quelle forme convient ?', 'Celle-ci.', ['Celui-ci.', 'Ceux-ci.'], 'Celle-ci remplace un nom féminin singulier comme jupe.'),
    ],
  },
  {
    start: 37, end: 38, title: 'Bilan 1 · achats et renseignements',
    goal: 'Réutiliser les expressions des achats, des prix et des demandes d’information.',
    explanation: [
      'Dans une interaction commerciale, combinez une demande polie, une précision utile et une vérification : quantité, prix, conditions ou disponibilité.',
      'Pour répondre avec tact, distinguez le fait de votre réaction : annoncez clairement le montant ou la règle, puis proposez une option si elle existe.',
    ],
    questions: [
      communicationChoice('Vous demandez le prix d’un bouquet avant de le choisir. Quelle question convient ?', 'Il est à combien, celui-ci ?', ['Il est à quelle heure ?', 'Il habite combien ?'], 'À combien porte ici sur le prix.'),
      communicationText('Complétez : Je vous ___ combien pour ces articles ?', 'dois', 'La formule naturelle pour demander le total est « Je vous dois combien ? ».'),
      communicationChoice('Un client souhaite échanger un article. Quelle réponse est la plus utile ?', 'Je vais vérifier les conditions de retour.', ['Je ne réponds jamais aux questions.', 'Vous avez choisi le mauvais jour.'], 'Vérifier la règle permet de répondre de façon précise et constructive.'),
    ],
  },
  {
    start: 39, end: 40, title: 'Se renseigner',
    goal: 'Demander une information pratique et orienter quelqu’un vers la bonne ressource.',
    explanation: [
      'Pour demander un renseignement, donnez le sujet et posez une question précise : inscription, horaires, tarifs ou accès. « Pourriez-vous me renseigner sur… ? » est une formule polie.',
      'Pour renseigner quelqu’un, fournissez une réponse utile et vérifiez si une précision reste nécessaire.',
    ],
    questions: [
      communicationChoice('Vous cherchez les horaires d’un centre. Que demandez-vous ?', 'Pourriez-vous me renseigner sur les horaires ?', ['Pourriez-vous me renseigner de couleur ?', 'Les horaires vous cherchent ?'], 'La demande nomme clairement le renseignement souhaité.'),
      communicationText('Complétez : Où est-ce que je peux me ___ pour cette activité ?', 'inscrire', 'S’inscrire signifie enregistrer sa participation à une activité.'),
      communicationChoice('Quelle réponse oriente utilement une personne ?', 'Les horaires sont affichés sur le site du centre.', ['Je n’ai pas vu votre sac.', 'Le centre était bleu hier.'], 'Une source précise aide la personne à trouver l’information recherchée.'),
    ],
  },
  {
    start: 41, end: 44, title: 'Localiser et indiquer un chemin',
    goal: 'Demander où se trouve un lieu et comprendre un itinéraire.',
    explanation: [
      'Pour localiser, demandez « Où se trouve… ? » ou « Comment aller à… ? ». Une réponse peut indiquer un repère : près de, en face de, au bout de.',
      'Pour guider quelqu’un, enchaînez des actions simples : continuez, traversez, prenez la rue, tournez. Confirmez le point de départ ou le lieu d’arrivée.',
    ],
    questions: [
      communicationChoice('Vous cherchez une pharmacie. Quelle question est naturelle ?', 'Excusez-moi, où se trouve la pharmacie ?', ['Excusez-moi, quand se trouve la pharmacie ?', 'La pharmacie traverse où ?'], 'Où se trouve demande la localisation d’un lieu.'),
      communicationText('Complétez l’indication : Au prochain carrefour, tournez ___ gauche.', 'à', 'On dit tourner à gauche, avec la préposition à.'),
      communicationChoice('Que signifie « traversez le pont » ?', 'Passez d’un côté du pont à l’autre.', ['Attendez au début du pont.', 'Tournez autour du même endroit.'], 'Traverser signifie passer d’un côté à l’autre.'),
    ],
  },
  {
    start: 45, end: 50, title: 'Parler des lieux',
    goal: 'Décrire un lieu, situer une région et demander un itinéraire adapté.',
    explanation: [
      'Pour décrire un lieu, associez sa localisation à une caractéristique : « Le village se trouve au nord de la région » ; « la ville est connue pour ses vignobles ».',
      'Pour demander un trajet, précisez votre destination et le moyen de transport. Les repères comme « passer par », « suivre la route » et « prendre la direction de » aident à comprendre.',
    ],
    questions: [
      communicationChoice('Vous voulez savoir où se trouve une ville. Quelle question convient ?', 'Dans quelle région se trouve cette ville ?', ['De quelle couleur se trouve cette ville ?', 'À quelle heure se trouve cette ville ?'], 'Dans quelle région demande une localisation géographique.'),
      communicationText('Complétez : Pour rejoindre le village, il faut ___ cette route jusqu’au pont.', 'suivre', 'Suivre une route signifie continuer en restant sur cet itinéraire.'),
      communicationChoice('Vous demandez le trajet d’un train. Quelle question est précise ?', 'Par quelles villes passe-t-il ?', ['Quel âge a-t-il ?', 'Qui l’a peint ?'], 'Par quelles villes passe-t-il demande les étapes de l’itinéraire.'),
    ],
  },
  {
    start: 51, end: 54, title: 'Prendre ou résilier un contrat',
    goal: 'Souscrire à un service ou expliquer qu’on veut mettre fin à un contrat.',
    explanation: [
      'Pour souscrire, précisez le service et les conditions souhaitées, puis demandez les pièces ou les démarches nécessaires. Lisez la durée d’engagement et les frais.',
      'Pour résilier, indiquez le contrat concerné et la date souhaitée. Demandez une confirmation écrite et vérifiez le préavis avant d’envoyer votre demande.',
    ],
    questions: [
      communicationChoice('Vous souhaitez arrêter un abonnement. Quelle démarche est claire ?', 'Je voudrais résilier mon contrat à la fin du mois.', ['Je voudrais ouvrir mon contrat hier.', 'Je résilie le mois en couleur.'], 'Résilier signifie mettre fin au contrat ; la date précise facilite la demande.'),
      communicationText('Complétez : Avant de signer, je vérifie la durée d’___ .', 'engagement', 'La durée d’engagement indique combien de temps le contrat oblige le client.'),
      communicationChoice('Après une demande de résiliation, que vaut-il mieux obtenir ?', 'Une confirmation écrite de la date de fin.', ['Une invitation à déjeuner.', 'Une description de la météo.'], 'Une confirmation écrite garde une trace de la démarche et de sa date.'),
    ],
  },
  {
    start: 55, end: 58, title: 'Expliquer le fonctionnement',
    goal: 'Comprendre une procédure et expliquer les étapes d’un service ou d’un appareil.',
    explanation: [
      'Pour expliquer un fonctionnement, décrivez les étapes dans l’ordre avec « d’abord », « ensuite » et « enfin ». Des verbes précis rendent la procédure facile à suivre.',
      'Si un système ne fonctionne pas, nommez le problème et demandez ce qu’il faut faire. Pour un transport, vérifiez les annonces, les changements et les solutions de remplacement.',
    ],
    questions: [
      communicationChoice('Vous expliquez une procédure en plusieurs étapes. Quel connecteur annonce la première ?', 'D’abord', ['Pourtant', 'Jamais'], 'D’abord indique le début d’une suite d’étapes.'),
      communicationText('Complétez : Le billet peut être ___ à l’avance. (acheter)', 'acheté', 'La tournure passive est « peut être acheté » : être + participe passé.'),
      communicationChoice('Le trafic est interrompu. Quelle question aide à agir ?', 'Quel itinéraire de remplacement conseillez-vous ?', ['Quel est le goût du trafic ?', 'Qui a peint l’annonce ?'], 'Un itinéraire de remplacement répond au problème de transport.'),
    ],
  },
  {
    start: 59, end: 62, title: 'Déclarer un vol ou un accident',
    goal: 'Raconter un incident avec des faits utiles et demander la marche à suivre.',
    explanation: [
      'Pour déclarer un incident, indiquez ce qui s’est passé, où et quand. Distinguez les faits observés des suppositions et mentionnez les objets ou documents concernés.',
      '« On m’a volé… » et « Je me suis fait voler… » permettent d’expliquer un vol. Pour un dossier d’assurance, demandez quels justificatifs fournir et notez les références.',
    ],
    questions: [
      communicationChoice('Vous signalez la disparition de votre portefeuille. Quelle phrase est claire ?', 'Je me suis fait voler mon portefeuille hier.', ['J’ai volé mon portefeuille à hier.', 'Mon portefeuille a appelé la police.'], 'La tournure se faire voler permet de signaler que l’on est victime d’un vol.'),
      communicationText('Complétez : On m’a ___ mon vélo devant la gare. (voler)', 'volé', 'Après avoir, le participe passé de voler est volé.'),
      communicationChoice('Pour un dossier d’assurance, quelle précision est utile ?', 'La date et le lieu de l’incident.', ['Le nom de votre film préféré.', 'La couleur du ciel la semaine dernière.'], 'La date et le lieu aident à établir les circonstances de l’incident.'),
    ],
  },
  {
    start: 63, end: 66, title: 'Parler de sa santé',
    goal: 'Décrire des symptômes et comprendre des conseils de santé courants.',
    explanation: [
      'Décrivez les symptômes avec des mots simples : « J’ai mal à la gorge », « je tousse depuis hier » ou « je me suis fait une coupure ». Précisez depuis quand et ce qui a changé.',
      'Pour demander conseil, expliquez les allergies et les traitements en cours. Un professionnel de santé peut vous orienter ; en cas d’urgence, contactez les services locaux.',
    ],
    questions: [
      communicationChoice('À la pharmacie, vous décrivez une douleur. Quelle phrase convient ?', 'J’ai mal à la gorge depuis hier.', ['Je suis mal à la gorge demain.', 'J’ai la gorge chez le pharmacien.'], 'Avoir mal à + partie du corps décrit la douleur, et depuis indique son début.'),
      communicationText('Complétez : Je tousse ___ deux jours. (durée commencée dans le passé)', 'depuis', 'Depuis introduit une durée qui a commencé et continue au présent.'),
      communicationChoice('Quelle information faut-il préciser avant de demander un produit ?', 'Une allergie connue ou un traitement en cours.', ['Le nom de votre boulangerie.', 'La couleur de vos chaussures.'], 'Les allergies et traitements sont importants pour la sécurité du conseil.'),
    ],
  },
  {
    start: 67, end: 70, title: 'À l’université',
    goal: 'Parler de la vie étudiante, d’un cursus et d’un projet de recherche.',
    explanation: [
      'Pour parler des études, précisez le cursus, l’année et l’objectif : suivre un cours, préparer un exposé ou définir un sujet de recherche.',
      'Une demande à un enseignant peut annoncer le motif puis poser une question précise. « Il faut que je précise mon sujet » exprime une nécessité liée au travail.',
    ],
    questions: [
      communicationChoice('Vous demandez un rendez-vous pour préciser votre sujet de recherche. Quelle entrée convient ?', 'Je souhaiterais vous parler de mon sujet de recherche.', ['Je recherche votre sujet dans le couloir.', 'Je suis un rendez-vous de sujet.'], 'La phrase annonce clairement le motif de la demande.'),
      communicationText('Complétez : Il faut que je ___ mon sujet avant la réunion. (préciser)', 'précise', 'Après il faut que, le verbe se met au subjonctif : que je précise.'),
      communicationChoice('Vous présentez un projet d’études. Quelle information est pertinente ?', 'Le cursus et l’année d’étude.', ['Le prix de votre dernier repas.', 'La météo le jour de votre naissance.'], 'Le cursus et l’année situent le parcours universitaire.'),
    ],
  },
  {
    start: 71, end: 72, title: 'Bilan 2 · services et démarches',
    goal: 'Réunir les expressions utiles pour s’informer, se déplacer et effectuer une démarche.',
    explanation: [
      'Dans une démarche pratique, commencez par décrire votre objectif, puis demandez le renseignement ou l’action nécessaire. Reformulez les étapes importantes pour vérifier votre compréhension.',
      'Pour signaler un problème, donnez les faits essentiels et demandez une solution ou la procédure à suivre.',
    ],
    questions: [
      communicationChoice('Vous cherchez le service d’accueil dans un bâtiment. Quelle question poser ?', 'Où se trouve l’accueil, s’il vous plaît ?', ['Quand se trouve l’accueil ?', 'Qui a mangé l’accueil ?'], 'Où se trouve demande une localisation.'),
      communicationText('Complétez : Je voudrais me ___ à cette formation. (enregistrer)', 'inscrire', 'S’inscrire signifie enregistrer sa participation.'),
      communicationChoice('Vous venez de perdre un objet et demandez la procédure. Quelle phrase aide le plus ?', 'À qui dois-je signaler cette perte ?', ['Quel âge a cette perte ?', 'La perte est-elle jolie ?'], 'La question identifie la personne ou le service à contacter.'),
    ],
  },
  {
    start: 73, end: 76, title: 'Téléphoner',
    goal: 'Se présenter, demander un interlocuteur et transmettre un message par téléphone.',
    explanation: [
      'Au téléphone, saluez puis identifiez-vous si nécessaire. Pour demander quelqu’un, dites « Je voudrais parler à… » ou « Pourriez-vous me le/la passer ? ».',
      'Si la personne est absente, proposez de rappeler ou laissez un message court avec votre nom, votre numéro et le motif de l’appel.',
    ],
    questions: [
      communicationChoice('Vous appelez un bureau et demandez une personne poliment. Que dites-vous ?', 'Je voudrais parler à Mme Martin, s’il vous plaît.', ['Passez Mme Martin sans bonjour.', 'Mme Martin téléphone hier.'], 'Je voudrais parler à… est une formule polie au téléphone.'),
      communicationText('Complétez : Pourriez-vous me ___ le responsable, s’il vous plaît ?', 'passer', 'Au téléphone, passer quelqu’un signifie vous mettre en communication avec lui.'),
      communicationChoice('La personne demandée est absente. Quelle réponse est utile ?', 'Puis-je lui laisser un message ?', ['Je raccroche sans rien dire.', 'Je lui donne votre chaise.'], 'Proposer de laisser un message permet de transmettre l’information.'),
    ],
  },
  {
    start: 77, end: 80, title: 'Prendre et déplacer un rendez-vous',
    goal: 'Proposer un moment, confirmer un rendez-vous ou le reporter.',
    explanation: [
      'Pour proposer une rencontre, indiquez une période ou une date : « Tu serais libre jeudi ? ». Pour confirmer, répétez l’heure et le lieu.',
      'Si vous ne pouvez pas venir, prévenez dès que possible, excusez-vous et proposez une autre date. « Reporter » ou « remettre » un rendez-vous signifie le déplacer à plus tard.',
    ],
    questions: [
      communicationChoice('Vous proposez un déjeuner sans imposer de date. Quelle formule convient ?', 'Est-ce que tu serais libre un de ces jours ?', ['Tu déjeunes moi demain hier.', 'Réponds au déjeuner.'], 'La question ouverte propose une rencontre tout en laissant le choix.'),
      communicationText('Complétez : Je dois ___ notre rendez-vous à la semaine prochaine. (déplacer)', 'reporter', 'Reporter un rendez-vous signifie le déplacer à une date ultérieure.'),
      communicationChoice('Vous ne pouvez pas venir. Quelle réponse est la plus attentionnée ?', 'Je suis désolé(e), pouvons-nous fixer une autre date ?', ['Je ne viens pas. Au revoir.', 'Le rendez-vous est toujours hier.'], 'S’excuser et proposer une autre date facilite la réorganisation.'),
    ],
  },
  {
    start: 81, end: 86, title: 'Demander de faire quelque chose',
    goal: 'Formuler une demande de service et la rendre adaptée à la relation.',
    explanation: [
      'Une demande peut être directe ou atténuée : « Tu peux m’aider ? », « Pourriez-vous… ? », « Ça ne vous dérangerait pas de… ? ». Choisissez la formule selon la relation.',
      'Précisez le service et le moment souhaité, puis remerciez. Si vous acceptez une demande, confirmez ce que vous allez faire.',
    ],
    questions: [
      communicationChoice('Vous demandez un petit service à une voisine que vous connaissez peu. Quelle formule convient ?', 'Pourriez-vous m’aider quelques minutes, s’il vous plaît ?', ['Aide-moi tout de suite !', 'Tu as aidé hier.'], 'Le conditionnel et s’il vous plaît rendent la demande plus polie.'),
      communicationText('Complétez : Ça ne vous dérangerait pas ___ fermer la fenêtre ?', 'de', 'La construction est « ça ne vous dérangerait pas de + infinitif ».'),
      communicationChoice('Quelle réponse accepte clairement la demande ?', 'Bien sûr, je peux m’en occuper.', ['Je n’ai pas compris la couleur.', 'Demandez à la fenêtre.'], 'La réponse confirme explicitement que la personne rendra le service.'),
    ],
  },
  {
    start: 87, end: 90, title: 'Donner des instructions',
    goal: 'Formuler une consigne compréhensible et adapter l’impératif au destinataire.',
    explanation: [
      'L’impératif sert à donner une consigne : « Regarde », « prenez le dossier », « allons-y ». La forme dépend de la personne à qui l’on s’adresse.',
      'Pour interdire une action, placez ne… pas autour du verbe : « Ne traverse pas ici ». Ajoutez un repère ou une raison si la consigne pourrait être ambiguë.',
    ],
    questions: [
      communicationChoice('Vous guidez un collègue poliment. Quelle consigne est correcte ?', 'Prenez le dossier et envoyez-le avant midi.', ['Prends le dossier hier.', 'Vous prenez le dossier demain ?'], 'Prenez est l’impératif de vous et convient à une consigne adressée poliment.'),
      communicationText('Complétez l’interdiction : ___ traversez pas avant le feu vert.', 'Ne', 'À l’impératif négatif, ne précède pas le verbe et pas le suit.'),
      communicationChoice('Quelle phrase donne une instruction à plusieurs personnes ?', 'Ouvrez vos cahiers à la page suivante.', ['Vous ouvrirez peut-être hier.', 'Les cahiers sont ouverts par le vent.'], 'Ouvrez est l’impératif à vous, adressé à plusieurs personnes.'),
    ],
  },
  {
    start: 91, end: 94, title: 'Insister',
    goal: 'Rappeler l’importance d’une demande et expliquer pourquoi elle est urgente.',
    explanation: [
      'Pour insister sans perdre son calme, répétez l’élément important et justifiez-le : « J’en ai vraiment besoin aujourd’hui, car… ». Des mots comme vraiment ou absolument renforcent le propos.',
      'Restez précis et respectueux. Une raison concrète est généralement plus efficace qu’un ordre ou qu’une accusation.',
    ],
    questions: [
      communicationChoice('Un document est nécessaire aujourd’hui. Quelle phrase insiste avec une raison ?', 'J’en ai vraiment besoin aujourd’hui, car mon départ est demain.', ['Donnez-le sans écouter.', 'Le document est bleu aujourd’hui.'], 'La demande est renforcée et appuyée par une raison concrète.'),
      communicationText('Complétez : Il me faut ___ ce document avant midi. (insistance)', 'absolument', 'Absolument renforce le caractère indispensable de la demande.'),
      communicationChoice('Quelle stratégie aide à insister de façon constructive ?', 'Rappeler le besoin et expliquer la contrainte.', ['Répéter une insulte.', 'Changer de sujet sans explication.'], 'Une explication concrète rend l’insistance compréhensible et respectueuse.'),
    ],
  },
  {
    start: 95, end: 96, title: 'Contester',
    goal: 'Signaler un désaccord ou une erreur en distinguant les faits et son point de vue.',
    explanation: [
      'Pour contester, rappelez d’abord le fait vérifiable : la commande, le reçu ou la situation observée. Puis expliquez calmement ce qui ne correspond pas.',
      'Une formulation précise comme « Il y a une erreur sur… » ouvre une discussion plus utile qu’une accusation générale.',
    ],
    questions: [
      communicationChoice('Une livraison ne correspond pas au reçu. Quelle phrase est constructive ?', 'Il y a une erreur sur la commande : il manque une chaise.', ['Votre livraison est toujours mauvaise.', 'La chaise commande le reçu.'], 'La phrase nomme l’erreur et précise le fait à corriger.'),
      communicationText('Complétez : Ce n’est pas le modèle que j’ai ___. (commander)', 'commandé', 'Le participe passé de commander avec avoir est commandé.'),
      communicationChoice('Quelle réaction permet de résoudre le désaccord ?', 'Comparer la livraison avec le bon de commande.', ['Refuser de regarder les documents.', 'Parler d’un autre sujet.'], 'Le bon de commande permet de vérifier objectivement ce qui était prévu.'),
    ],
  },
  {
    start: 97, end: 102, title: 'Formuler une plainte',
    goal: 'Décrire une gêne ou un défaut et demander une réparation ou une solution.',
    explanation: [
      'Dans une plainte, expliquez le problème, sa durée et ses conséquences : « Depuis deux jours, il n’y a plus d’eau chaude. » Demandez ensuite une action précise.',
      'Pour relier une cause à son effet, utilisez « à cause de » devant un nom ou « comme » devant une proposition. Un ton ferme mais poli aide à faire avancer la demande.',
    ],
    questions: [
      communicationChoice('Vous signalez une fuite qui dure depuis hier. Quelle phrase est précise ?', 'Il y a une fuite depuis hier ; pourriez-vous envoyer quelqu’un ?', ['L’eau est bleue depuis mardi dernier peut-être.', 'La fuite vous téléphone.'], 'La phrase donne la durée et demande une intervention précise.'),
      communicationText('Complétez : Nous n’avons pas dormi ___ du bruit des voisins.', 'à cause', 'À cause de introduit un nom qui explique la raison ; ici, « à cause du bruit ».'),
      communicationChoice('Quel ton convient pour demander la réparation d’un appareil ?', 'Le problème continue ; pourriez-vous m’indiquer la solution ?', ['Vous êtes tous incapables !', 'Je ne vais pas expliquer le problème.'], 'La demande reste ferme, décrit la situation et sollicite une solution.'),
    ],
  },
  {
    start: 103, end: 104, title: 'Bilan 3 · réclamations et échanges',
    goal: 'Combiner une explication factuelle, une plainte et une demande de résolution.',
    explanation: [
      'Pour résoudre une difficulté, présentez les faits dans l’ordre, indiquez la conséquence et formulez ce que vous attendez : une correction, un renseignement ou un délai.',
      'Dans une conversation délicate, le vouvoiement, les excuses et les questions précises rendent le désaccord plus facile à traiter.',
    ],
    questions: [
      communicationChoice('Une facture comporte une faute dans votre nom. Quelle phrase explique le problème ?', 'Il y a une erreur sur mon nom : il s’écrit avec un d final.', ['Mon nom a le prix de la facture.', 'La facture connaît mon voisin.'], 'La phrase localise l’erreur et fournit la correction attendue.'),
      communicationText('Complétez : Cela fait deux jours ___ je n’ai plus d’eau chaude.', 'que', 'La structure « cela fait… que » indique une durée qui continue.'),
      communicationChoice('Quelle demande accompagne bien une réclamation ?', 'Pourriez-vous vérifier le dossier et me tenir informé(e) ?', ['Vous devez deviner la suite.', 'Je ne souhaite aucune réponse.'], 'La demande précise l’action attendue et permet un suivi.'),
    ],
  },
  {
    start: 105, end: 108, title: 'Tutoyer ou vouvoyer',
    goal: 'Choisir entre tu et vous selon la relation et la situation.',
    explanation: [
      'On tutoie souvent les proches, les amis et les enfants ; on vouvoie généralement une personne inconnue, un professionnel ou un interlocuteur dans un cadre formel.',
      'Le choix concerne aussi les verbes et les possessifs : « Tu peux me rappeler ? » mais « Vous pouvez me rappeler ? ». Suivez le registre de l’échange.',
    ],
    questions: [
      communicationChoice('Vous vous adressez à une agente que vous rencontrez pour la première fois. Quelle phrase convient ?', 'Pourriez-vous m’indiquer le bureau, s’il vous plaît ?', ['Tu peux me dire où c’est ?', 'Dis-moi tout de suite.'], 'Le vouvoiement est le choix prudent dans une première interaction professionnelle.'),
      communicationText('Complétez au tutoiement : ___ peux m’aider après le cours ?', 'Tu', 'Tu est le pronom sujet à employer au tutoiement.'),
      communicationChoice('Quelle formule est cohérente au vouvoiement ?', 'Vous avez votre rendez-vous à quatorze heures.', ['Tu avez ton rendez-vous.', 'Vous as ton rendez-vous.'], 'Vous s’emploie avec avez, et le possessif correspondant est votre.'),
    ],
  },
  {
    start: 109, end: 110, title: 'S’excuser et excuser',
    goal: 'Présenter des excuses ou accepter celles d’une autre personne.',
    explanation: [
      'Pour s’excuser, reconnaissez la gêne et ajoutez une formule adaptée : « Pardon », « Je suis désolé(e) » ou « Excusez-moi, je ne l’ai pas fait exprès ».',
      'Pour répondre, on peut accepter les excuses avec « Ce n’est pas grave » ou préciser calmement ce qui a dérangé.',
    ],
    questions: [
      communicationChoice('Vous avez bousculé quelqu’un sans le vouloir. Que dites-vous ?', 'Pardon, je ne l’ai pas fait exprès.', ['C’est vous qui êtes tombé hier.', 'Je ne vous ai pas demandé.'], 'Pardon reconnaît l’incident et la suite précise qu’il était involontaire.'),
      communicationText('Complétez : Je suis désolé ___ le retard.', 'pour', 'On peut dire « être désolé pour » un retard ou une situation.'),
      communicationChoice('Quelle réponse accepte des excuses pour une petite gêne ?', 'Ce n’est pas grave.', ['Je suis votre professeur.', 'Le rendez-vous est mardi.'], 'Ce n’est pas grave rassure la personne et accepte ses excuses.'),
    ],
  },
  {
    start: 111, end: 112, title: 'Vérifier et contrôler',
    goal: 'Confirmer qu’une action a été faite et contrôler une information importante.',
    explanation: [
      'Pour vérifier, posez une question avec « bien » : « Tu as bien pris ton passeport ? ». Pour contrôler une information, demandez une confirmation ou comparez-la à un document.',
      'Une réponse peut rassurer ou signaler un oubli. Reformuler l’élément vérifié évite les malentendus.',
    ],
    questions: [
      communicationChoice('Avant le départ, vous vérifiez un document. Quelle question convient ?', 'Tu as bien pris ton passeport ?', ['Tu as pris ton passeport de couleur ?', 'Tu prends ton passeport hier ?'], 'Bien permet de vérifier que l’action attendue a été faite.'),
      communicationText('Complétez : Vérifiez ___ l’adresse avant d’envoyer le colis.', 'bien', 'Bien souligne qu’il faut contrôler soigneusement l’adresse.'),
      communicationChoice('Vous voulez confirmer une heure annoncée. Quelle réponse est utile ?', 'Je vérifie le message et je vous confirme l’heure.', ['Je ne me souviens pas de la couleur.', 'L’heure a pris le train.'], 'Vérifier la source puis confirmer évite de transmettre une information incertaine.'),
    ],
  },
  {
    start: 113, end: 116, title: 'Affirmer ou nier',
    goal: 'Confirmer une information avec assurance ou la nier sans ambiguïté.',
    explanation: [
      'Pour affirmer avec insistance, on peut dire « Bien sûr que… », « C’est exact » ou « Je vous assure que… ». Pour nier, utilisez « pas du tout », « absolument pas » ou une négation adaptée.',
      'Choisissez une formulation qui répond directement à la question, puis ajoutez une précision si nécessaire.',
    ],
    questions: [
      communicationChoice('On doute de votre réponse et vous voulez confirmer fermement. Que dites-vous ?', 'Bien sûr que j’ai envoyé le dossier.', ['Je ne connais pas le dossier peut-être.', 'Le dossier a un frère.'], 'Bien sûr que renforce une affirmation sans changer son sens.'),
      communicationText('Complétez la négation : Je ne suis ___ d’accord avec cette information.', 'pas', 'La négation courante se forme avec ne… pas autour du verbe.'),
      communicationChoice('Quelle réponse nie clairement une accusation ?', 'Absolument pas, je n’ai rien pris.', ['Bien sûr, peut-être pas du tout.', 'Je prendrai quelque chose demain.'], 'Absolument pas renforce la négation et la phrase précise la réponse.'),
    ],
  },
  {
    start: 117, end: 122, title: 'Faire des compliments',
    goal: 'Exprimer une appréciation positive avec une phrase exclamative naturelle.',
    explanation: [
      'Un compliment peut porter sur une personne, un objet ou un résultat. « Tu es superbe ! », « Quel bel appartement ! » et « Qu’est-ce que c’est joli ! » expriment une appréciation.',
      'La phrase exclamative peut commencer par quel/quelle ou qu’est-ce que. Adaptez l’accord au nom : quel livre, quelle robe, quels paysages.',
    ],
    questions: [
      communicationChoice('Vous admirez une robe. Quel compliment est naturel ?', 'Qu’est-ce qu’elle est élégante, cette robe !', ['Combien coûte-t-elle demain ?', 'La robe est-elle fatiguée ?'], 'Qu’est-ce qu’elle est élégante exprime une appréciation positive.'),
      communicationText('Complétez : ___ belle idée ! (exclamation au féminin)', 'Quelle', 'Quelle s’accorde avec le nom féminin idée.'),
      communicationChoice('Quel compliment porte sur un appartement agréable ?', 'Qu’il est accueillant, cet appartement !', ['À quelle heure est l’appartement ?', 'L’appartement a téléphoné.'], 'Accueillant exprime une appréciation positive du lieu.'),
    ],
  },
  {
    start: 123, end: 126, title: 'Féliciter et consoler',
    goal: 'Féliciter une réussite et soutenir quelqu’un après une déception.',
    explanation: [
      'Pour féliciter, nommez la réussite ou utilisez « Bravo ! », « Félicitations ! » et « Je suis content(e) pour toi ». Une réaction précise paraît plus sincère.',
      'Pour consoler, reconnaissez la déception et montrez votre soutien : « Je suis désolé(e) pour toi » ou « Ce n’est pas grave, tu feras mieux la prochaine fois ». Évitez de minimiser la peine.',
    ],
    questions: [
      communicationChoice('Une amie vient de réussir son examen. Que lui dites-vous ?', 'Bravo, je te félicite pour ta réussite !', ['Dommage que tu aies raté.', 'Tu devrais recommencer l’examen hier.'], 'Féliciter nomme clairement la réussite et exprime une réaction positive.'),
      communicationText('Complétez : Je suis désolé ___ toi, ça doit être décevant.', 'pour', 'On dit « être désolé pour quelqu’un » afin d’exprimer sa compassion.'),
      communicationChoice('Un collègue n’a pas obtenu le poste. Quelle réponse soutient sans minimiser ?', 'Je suis désolé pour toi ; tu as beaucoup travaillé.', ['Ce n’est rien, arrête d’y penser.', 'C’est une excellente nouvelle !'], 'La phrase reconnaît la déception et valorise les efforts accomplis.'),
    ],
  },
  {
    start: 127, end: 132, title: 'Bavarder',
    goal: 'Engager une conversation légère, la relancer et présenter des personnes.',
    explanation: [
      'Pour bavarder, commencez par une salutation ou une question simple : « Ça va ? », « Quoi de neuf ? ». Une réaction brève et une question de suivi entretiennent l’échange.',
      'Pour présenter deux personnes, donnez leur prénom et un lien utile. Adaptez la familiarité au contexte et laissez à chacun le temps de répondre.',
    ],
    questions: [
      communicationChoice('Vous retrouvez un collègue que vous n’avez pas vu depuis longtemps. Que dites-vous ?', 'Salut, ça fait longtemps ! Quoi de neuf ?', ['Je réclame une facture immédiatement.', 'Je vous présente le bâtiment.'], 'La salutation et la question ouverte lancent une conversation informelle.'),
      communicationText('Complétez : Je ne l’ai pas vu depuis longtemps ; je serais très ___ de le revoir. (étonné)', 'étonné', 'Étonné convient pour exprimer une réaction à une rencontre inattendue.'),
      communicationChoice('Vous présentez une amie à un collègue. Quelle phrase convient ?', 'Je te présente Léa, une amie de l’université.', ['Je te commande Léa pour midi.', 'Léa est où demain ?'], 'Je te présente donne le prénom et un repère sur la personne.'),
    ],
  },
  {
    start: 133, end: 134, title: 'Bilan 4 · relations et conversation',
    goal: 'Choisir le registre, réagir à une nouvelle et maintenir un échange cordial.',
    explanation: [
      'Une conversation fluide tient compte de la relation : tutoiement ou vouvoiement, excuses si besoin, puis réponse adaptée au message reçu.',
      'Pour féliciter, consoler ou faire un compliment, nommez ce qui motive votre réaction. Une formule brève et sincère vaut mieux qu’une réponse automatique.',
    ],
    questions: [
      communicationChoice('Vous rencontrez le directeur pour la première fois. Quel pronom choisissez-vous ?', 'Vous.', ['Tu.', 'On vous deux.'], 'Le vouvoiement est généralement adapté à une première rencontre formelle.'),
      communicationText('Complétez : ___ vous félicite pour votre réussite !', 'Je', '« Je vous félicite » formule directement des félicitations.'),
      communicationChoice('Une personne s’excuse d’un petit retard. Quelle réponse apaise ?', 'Ce n’est pas grave, merci de m’avoir prévenu(e).', ['Vous êtes toujours en retard !', 'Le retard est un dessert.'], 'La réponse accepte les excuses et reconnaît le fait d’avoir prévenu.'),
    ],
  },
  {
    start: 135, end: 138, title: 'Proposer',
    goal: 'Suggérer une activité ou une solution et laisser une place à la réponse.',
    explanation: [
      'Pour proposer, utilisez « On pourrait… », « Ça te dirait de… ? » ou « Et si on… ? ». Ces formules présentent une idée sans l’imposer.',
      'Écoutez la réponse : si la personne hésite ou refuse, demandez ce qui lui conviendrait ou suggérez une autre possibilité.',
    ],
    questions: [
      communicationChoice('Vous suggérez une promenade à un ami. Quelle proposition est naturelle ?', 'Ça te dirait de faire une promenade ?', ['Tu fais promenade moi hier.', 'Promenade obligatoire maintenant.'], 'Ça te dirait de… est une proposition amicale qui laisse le choix.'),
      communicationText('Complétez : On ___ visiter le nouveau musée samedi. (proposition)', 'pourrait', 'On pourrait + infinitif formule une suggestion de manière souple.'),
      communicationChoice('Votre ami ne peut pas samedi. Quelle réaction ouvre une autre option ?', 'Dimanche, ça t’irait mieux ?', ['Alors, nous n’avons plus rien à nous dire.', 'Tu devais être libre hier.'], 'La question propose une autre date et invite l’ami à répondre.'),
    ],
  },
  {
    start: 139, end: 142, title: 'Inviter',
    goal: 'Inviter quelqu’un, accepter ou décliner avec tact et convenir des détails.',
    explanation: [
      'Une invitation précise l’activité, le moment et parfois le lieu : « Ça vous dirait de dîner chez nous vendredi ? ». Laissez l’invité demander les détails.',
      'Pour accepter, dites « Avec plaisir ». Pour refuser, remerciez, donnez une raison simple et, si possible, proposez une autre occasion.',
    ],
    questions: [
      communicationChoice('Vous invitez des voisins à dîner. Quelle phrase convient ?', 'Ça vous dirait de dîner chez nous vendredi soir ?', ['Vous dînez chez nous sans choix.', 'Le dîner vous a téléphoné hier.'], 'La question formule une invitation et précise l’activité ainsi que le moment.'),
      communicationText('Complétez pour accepter : Avec ___ !', 'plaisir', 'Avec plaisir est une réponse positive et naturelle à une invitation.'),
      communicationChoice('Vous ne pouvez pas venir mais souhaitez garder le contact. Que dites-vous ?', 'Merci pour l’invitation ; je ne peux pas vendredi, mais une autre fois avec plaisir.', ['Non.', 'Je suis déjà venu demain.'], 'Remercier et proposer une autre occasion permet de refuser avec tact.'),
    ],
  },
  {
    start: 143, end: 148, title: 'Accueillir',
    goal: 'Recevoir des invités, proposer quelque chose et réagir à leur départ.',
    explanation: [
      'Pour accueillir, saluez vos invités, aidez-les à s’installer et proposez une boisson ou quelque chose à manger. « Servez-vous » invite chacun à prendre ce qu’il souhaite.',
      'Pendant le repas, vérifiez discrètement que tout va bien. Au départ, remerciez vos invités et répondez cordialement à leurs remerciements.',
    ],
    questions: [
      communicationChoice('Vos invités arrivent. Quelle phrase les met à l’aise ?', 'Entrez, installez-vous ; vous voulez boire quelque chose ?', ['Vous êtes en retard, partez.', 'Prenez la porte et revenez hier.'], 'La formule accueille et propose une aide concrète.'),
      communicationText('Complétez : Il y a du fromage sur la table, ___-vous. (invitation à se servir)', 'servez', 'Servez-vous est l’impératif pronominal qui invite les personnes à prendre quelque chose.'),
      communicationChoice('Vos invités annoncent qu’ils doivent partir. Quelle réponse est chaleureuse ?', 'Déjà ? Merci d’être venus, rentrez bien !', ['Vous avez oublié de payer.', 'Le fromage part demain.'], 'Remercier les invités et leur souhaiter un bon retour clôt la visite cordialement.'),
    ],
  },
  {
    start: 149, end: 152, title: 'Exprimer la surprise',
    goal: 'Réagir à une rencontre ou à une nouvelle inattendue.',
    explanation: [
      'La surprise peut être positive ou inquiète : « Quelle surprise ! », « Ça alors ! », « C’est étonnant ! ». Le ton et le contexte aident à comprendre la réaction.',
      'Pour demander une explication, ajoutez une question ouverte. Évitez de présenter une hypothèse comme un fait certain.',
    ],
    questions: [
      communicationChoice('Vous croisez une amie dans une ville lointaine. Quelle réaction convient ?', 'Toi ici ! Quelle bonne surprise !', ['Tu es partie depuis quelle heure ?', 'Je t’avais commandé hier.'], 'Quelle bonne surprise exprime une réaction positive à la rencontre inattendue.'),
      communicationText('Complétez : Ça alors, quelle ___ inattendue !', 'surprise', 'Surprise nomme une réaction provoquée par un événement imprévu.'),
      communicationChoice('Un collègue vous annonce un fait étonnant. Quelle question invite à expliquer ?', 'Vraiment ? Comment est-ce arrivé ?', ['Je sais déjà tout.', 'Quelle est la couleur du bureau ?'], 'La question montre l’étonnement et demande des détails.'),
    ],
  },
  {
    start: 153, end: 156, title: 'Regretter et reprocher',
    goal: 'Exprimer un regret ou formuler un reproche sans confondre les deux.',
    explanation: [
      'Un regret porte sur ce que l’on aurait voulu faire : « J’aurais dû appeler plus tôt ». Un reproche s’adresse à quelqu’un au sujet d’un acte : « Tu aurais pu me prévenir ».',
      'Pour garder un ton constructif, nommez l’action et son effet plutôt que de juger la personne.',
    ],
    questions: [
      communicationChoice('Vous avez oublié de répondre à un message important. Que dites-vous ?', 'J’aurais dû répondre plus tôt.', ['Tu aurais dû répondre à ma place.', 'Je réponds hier.'], 'J’aurais dû + participe passé exprime un regret concernant sa propre action.'),
      communicationText('Complétez le reproche : Tu aurais pu me ___ de ton retard. (prévenir)', 'prévenir', 'Après aurais pu, on utilise l’infinitif : prévenir.'),
      communicationChoice('Quelle phrase exprime un reproche précis plutôt qu’un jugement général ?', 'Tu aurais pu m’appeler avant de changer le plan.', ['Tu es toujours insupportable.', 'Tout va parfaitement bien.'], 'Le reproche porte sur une action concrète et évite d’attaquer la personne.'),
    ],
  },
  {
    start: 157, end: 158, title: 'Bilan 5 · projets et réactions',
    goal: 'Réinvestir les façons de proposer, inviter, accueillir et réagir avec tact.',
    explanation: [
      'Une réponse adaptée dépend de l’intention : accepter une invitation, refuser avec une autre proposition, féliciter ou exprimer un regret.',
      'Repérez qui parle à qui et ce qui vient de se passer avant de choisir une formule. Le registre et le temps verbal contribuent au sens.',
    ],
    questions: [
      communicationChoice('Vous proposez un dîner à une collègue. Quelle phrase laisse le choix ?', 'Est-ce que ça vous dirait de dîner ensemble ?', ['Vous dînerez avec moi, c’est décidé.', 'Le dîner est venu hier.'], 'Est-ce que ça vous dirait de… formule une invitation non imposée.'),
      communicationText('Complétez le regret : J’aurais ___ lui téléphoner plus tôt. (devoir)', 'dû', 'Le passé composé de devoir est dû ; « j’aurais dû » exprime un regret.'),
      communicationChoice('Un ami accepte de venir chez vous. Quelle réponse convient ?', 'Super, nous serons ravis de vous accueillir !', ['Vous auriez dû refuser.', 'Je ne vous ai pas invité.'], 'La réponse montre que l’invitation est bienvenue.'),
    ],
  },
  {
    start: 159, end: 164, title: 'Dire du bien',
    goal: 'Exprimer une appréciation positive sur une œuvre, une personne ou une expérience.',
    explanation: [
      'Pour dire du bien, nommez une qualité et donnez un détail : « Le film est captivant, surtout la fin ». Des adjectifs précis rendent l’appréciation crédible.',
      'On peut aussi parler de son expérience avec « J’ai beaucoup apprécié… » ou « Je suis ravi(e) de… ». Distinguez une opinion personnelle d’un fait.',
    ],
    questions: [
      communicationChoice('Vous avez apprécié un spectacle. Quelle phrase donne un avis positif précis ?', 'J’ai beaucoup aimé la mise en scène, elle était inventive.', ['Le spectacle mange la scène.', 'Je n’ai pas vu le spectacle mais il est mauvais.'], 'La phrase exprime une appréciation et en donne une raison précise.'),
      communicationText('Complétez : Je suis ravi ___ mon nouveau travail.', 'de', 'On dit être ravi de quelque chose ou de faire quelque chose.'),
      communicationChoice('Quelle phrase présente une appréciation personnelle ?', 'À mon avis, ce roman est très touchant.', ['Le roman pèse trois kilos.', 'Le roman a été livré mardi.'], 'À mon avis marque clairement une opinion personnelle.'),
    ],
  },
  {
    start: 165, end: 170, title: 'Critiquer',
    goal: 'Exprimer une critique argumentée en distinguant l’œuvre et la personne.',
    explanation: [
      'Pour critiquer de façon utile, indiquez ce qui vous déplaît puis expliquez pourquoi : « Le rythme est lent, donc l’histoire manque d’énergie ».',
      'Les structures « ce qui… », « ce que… » et « ce dont… » reprennent une idée : « Ce qui me gêne, c’est le bruit ». Évitez de transformer une critique d’un choix en attaque personnelle.',
    ],
    questions: [
      communicationChoice('Vous critiquez un film sans attaquer ses spectateurs. Quelle phrase est constructive ?', 'Le rythme est trop lent, ce qui rend le récit difficile à suivre.', ['Les gens qui aiment ce film sont bêtes.', 'Ce film a marché jusqu’à la gare.'], 'La critique porte sur un aspect précis de l’œuvre et explique son effet.'),
      communicationText('Complétez : Ce ___ me gêne, c’est le manque d’explications.', 'qui', 'Ce qui reprend ici la chose qui dérange : le manque d’explications.'),
      communicationChoice('Quelle phrase exprime une opinion critique avec mesure ?', 'Je trouve cette solution peu pratique, car elle prend beaucoup de temps.', ['Cette solution est nulle et vous aussi.', 'Tout le monde pense exactement comme moi.'], 'La phrase présente un avis et le justifie sans attaquer la personne.'),
    ],
  },
  {
    start: 171, end: 176, title: 'Demander et donner des conseils',
    goal: 'Solliciter un avis et proposer une action adaptée à la situation.',
    explanation: [
      'Pour demander conseil, exposez brièvement le problème puis demandez « Qu’est-ce que tu me conseilles ? » ou « À ta place, que ferais-tu ? ».',
      'Pour conseiller, utilisez « Tu pourrais… », « Il vaudrait mieux… » ou « Je te conseille de… ». Expliquez votre suggestion et évitez de la présenter comme un ordre.',
    ],
    questions: [
      communicationChoice('Vous demandez conseil avant un entretien d’embauche. Quelle question convient ?', 'À ta place, comment est-ce que tu t’habillerais ?', ['Tu as quelle couleur de rendez-vous ?', 'Habille-toi à ma place sans me dire.'], 'À ta place introduit une demande d’avis ou de conseil.'),
      communicationText('Complétez : Je te conseille ___ prendre rendez-vous avec un conseiller.', 'de', 'La construction est conseiller à quelqu’un de + infinitif.'),
      communicationChoice('Un ami a un problème et hésite sur la suite. Quelle suggestion est bien formulée ?', 'Tu pourrais en parler calmement avec lui.', ['Tu dois faire exactement ce que je dis.', 'Le problème est déjà résolu hier.'], 'Tu pourrais… propose une possibilité sans imposer une décision.'),
    ],
  },
  {
    start: 177, end: 178, title: 'Demander ou donner une opinion',
    goal: 'Solliciter un point de vue et annoncer clairement le sien.',
    explanation: [
      'Pour demander un avis, dites « Qu’en pensez-vous ? », « Quelle est votre opinion sur… ? » ou « Comment voyez-vous la situation ? ».',
      'Pour répondre, signalez votre point de vue : « À mon avis… », « Je trouve que… » ou « Il me semble que… ». Appuyez l’opinion sur une raison.',
    ],
    questions: [
      communicationChoice('Vous souhaitez connaître l’avis d’un groupe sur un projet. Quelle question poser ?', 'Qu’en pensez-vous ?', ['Où l’avez-vous acheté ?', 'Quand pensez-vous à demain ?'], 'Qu’en pensez-vous demande une opinion sur le sujet déjà évoqué.'),
      communicationText('Complétez : À mon ___, ce projet mérite d’être étudié.', 'avis', 'À mon avis est une expression courante pour introduire un point de vue.'),
      communicationChoice('Quelle réponse exprime une opinion et la justifie ?', 'Je trouve cette idée utile, car elle réduit les déplacements.', ['Cette idée a trois fenêtres.', 'Je ne peux pas donner de raison.'], 'La réponse marque un avis personnel et le justifie.'),
    ],
  },
  {
    start: 179, end: 182, title: 'Exprimer accord et désaccord',
    goal: 'Montrer son accord ou son opposition et expliquer sa position.',
    explanation: [
      'Pour être d’accord, dites « Je suis tout à fait d’accord » ou « C’est exactement ce que je pense ». Pour nuancer : « Je suis plutôt d’accord, mais… ».',
      'Pour exprimer un désaccord, utilisez une formule claire et une raison : « Je ne partage pas cet avis, parce que… ». Écoutez l’argument de l’autre avant de répondre.',
    ],
    questions: [
      communicationChoice('Vous êtes d’accord avec une proposition et voulez le dire clairement. Que dites-vous ?', 'Je suis tout à fait d’accord avec cette proposition.', ['Je ne suis pas du tout d’accord.', 'Je connais cette proposition hier.'], 'Tout à fait d’accord exprime un accord fort.'),
      communicationText('Complétez : Je ne partage pas cet ___, car le trajet serait trop long.', 'avis', 'On dit partager un avis : « je ne partage pas cet avis ».'),
      communicationChoice('Vous êtes partiellement d’accord. Quelle réponse convient ?', 'Je suis plutôt d’accord, mais il faudrait préciser le budget.', ['C’est faux et je refuse d’écouter.', 'Je suis absolument contre chaque détail.'], 'Plutôt d’accord exprime un accord nuancé, suivi d’une réserve.'),
    ],
  },
  {
    start: 183, end: 184, title: 'Parler de ses intentions et de ses espoirs',
    goal: 'Évoquer un projet, une intention ou un souhait pour l’avenir.',
    explanation: [
      'Une intention peut s’exprimer avec « envisager de », « avoir l’intention de » ou « compter + infinitif ». Un espoir s’introduit avec « espérer » ou « souhaiter ».',
      'Distinguez le projet déjà envisagé d’un souhait moins certain : « Nous comptons déménager » présente une intention ; « J’espère trouver une maison » exprime un espoir.',
    ],
    questions: [
      communicationChoice('Vous avez décidé de chercher un logement à la campagne. Quelle phrase exprime le projet ?', 'Nous avons l’intention de chercher une maison à la campagne.', ['Nous avons l’intention que maison hier.', 'La maison compte nous.'], 'Avoir l’intention de + infinitif exprime un projet envisagé.'),
      communicationText('Complétez : J’espère ___ un logement près du travail. (trouver)', 'trouver', 'Espérer est suivi de l’infinitif lorsque le sujet ne change pas.'),
      communicationChoice('Quelle phrase présente plutôt un espoir qu’une décision certaine ?', 'J’espère que nous trouverons un jardin agréable.', ['Nous avons signé le contrat hier.', 'Nous déménageons lundi, c’est confirmé.'], 'J’espère exprime un souhait dont la réalisation reste incertaine.'),
    ],
  },
  {
    start: 185, end: 186, title: 'Bilan 6 · opinions et projets',
    goal: 'Réviser les opinions, les conseils, les accords et les projets futurs.',
    explanation: [
      'Dans une discussion, identifiez l’intention de l’interlocuteur : avis, accord, désaccord, conseil ou projet. Choisissez une formule correspondant à cette intention.',
      'Justifiez votre opinion et distinguez les degrés de certitude : une intention est un projet, tandis qu’un espoir exprime un souhait.',
    ],
    questions: [
      communicationChoice('Vous n’êtes pas d’accord avec une décision et souhaitez expliquer votre point de vue. Quelle phrase convient ?', 'Je ne partage pas cet avis, car le délai est trop court.', ['Je partage cet avis totalement.', 'Le délai est une maison à la campagne.'], 'La phrase exprime le désaccord et donne une raison.'),
      communicationText('Complétez : Ils ont l’intention ___ déménager l’an prochain.', 'de', 'La structure est avoir l’intention de + infinitif.'),
      communicationChoice('Quelle phrase formule un conseil sans donner un ordre ?', 'Tu pourrais demander un délai supplémentaire.', ['Demande-le immédiatement, sans discuter.', 'Tu as demandé un délai hier.'], 'Tu pourrais présente une suggestion comme une possibilité.'),
    ],
  },
];

const communicationAdditionalQuestions = {
  'Faire le marché': communicationText('Au rayon fromage, je voudrais une ___ de comté. (portion coupée)', 'tranche', 'Une tranche est une portion coupée dans un produit comme le fromage.'),
  'Passer une commande': communicationChoice('À la pâtisserie, vous précisez le jour de retrait. Quelle formule convient ?', 'Ce gâteau est à retirer samedi matin.', ['Ce gâteau est à retirer depuis samedi.', 'Ce gâteau est retiré par la matinée.'], 'À retirer samedi matin précise le moment où la commande sera récupérée.'),
  'Parler des prix': communicationText('Le vendeur rend la ___ après un paiement en espèces.', 'monnaie', 'La monnaie est la somme rendue quand le paiement dépasse le prix.'),
  'Mesures et quantités': communicationText('Pour repeindre la pièce, j’achète deux ___ de peinture.', 'pots', 'La peinture s’achète couramment en pots.'),
  'Modifier une réservation': communicationChoice('Vous souhaitez changer le nombre de personnes. Quelle demande est précise ?', 'Pourriez-vous modifier la réservation pour six personnes ?', ['Pourriez-vous réserver les personnes pour modifier ?', 'Les personnes ont-elles changé la réservation ?'], 'La phrase demande de modifier la réservation et précise le nouveau nombre de personnes.'),
  'À la banque': communicationChoice('Vous voulez savoir combien d’argent reste sur votre compte. Que demandez-vous ?', 'Quel est le solde de mon compte ?', ['Quel est le quai de mon compte ?', 'Quelle est la taille de mon compte ?'], 'Le solde indique la somme disponible sur un compte.'),
  'Échanger ou se faire rembourser': communicationText('Pour retourner un achat, je garde le ticket de ___.', 'caisse', 'Le ticket de caisse sert de justificatif d’achat.'),
  'Hésiter et dire qu’on ne sait pas': communicationChoice('Vous n’arrivez pas à choisir une option. Quelle phrase l’exprime ?', 'Je n’arrive pas à me décider.', ['J’ai déjà confirmé mon choix.', 'Je connais déjà la réponse.'], 'Ne pas arriver à se décider exprime clairement l’indécision.'),
  'Faire des comparaisons': communicationText('Ces deux manteaux sont beaux ; je préfère ___-là. (masculin pluriel)', 'ceux', 'Ceux-là remplace un nom masculin pluriel comme manteaux.'),
  'Bilan 1 · achats et renseignements': communicationChoice('Vous demandez un renseignement dans un magasin. Quelle formule est polie ?', 'Pourriez-vous me renseigner, s’il vous plaît ?', ['Vous allez me renseigner immédiatement.', 'Je renseigne vous sur le magasin.'], 'Le conditionnel et s’il vous plaît atténuent la demande.'),
  'Se renseigner': communicationText('Je voudrais me ___ sur les horaires du centre.', 'renseigner', 'Se renseigner sur un sujet signifie chercher des informations à son propos.'),
  'Localiser et indiquer un chemin': communicationChoice('La mairie est de l’autre côté de la rue, juste en face. Elle est ___ la rue.', 'en face de', ['au bout de', 'à l’intérieur de'], 'En face de indique que deux lieux se trouvent l’un devant l’autre.'),
  'Parler des lieux': communicationText('Le village se trouve au ___ de la vallée. (point cardinal)', 'nord', 'Nord est un point cardinal qui situe un lieu.'),
  'Prendre ou résilier un contrat': communicationText('Avant de mettre fin au contrat, vérifiez le délai de ___.', 'préavis', 'Le préavis est le délai à respecter avant la fin d’un contrat.'),
  'Expliquer le fonctionnement': communicationText('___, on choisit le trajet ; ensuite, on valide le billet.', 'D’abord', 'D’abord introduit la première étape d’une procédure.'),
  'Déclarer un vol ou un accident': communicationText('Pour expliquer un incident, indiquez quand et ___ il a eu lieu.', 'où', 'Le lieu et le moment sont des informations de base pour décrire un incident.'),
  'Parler de sa santé': communicationChoice('Avant de conseiller un médicament, quelle information faut-il demander ?', 'Avez-vous des allergies connues ?', ['Avez-vous vu ce film hier ?', 'Avez-vous un billet de train ?'], 'Une allergie peut modifier le conseil de santé approprié.'),
  'À l’université': communicationText('Cette année, je prépare un ___ de recherche sur les langues.', 'sujet', 'Un sujet de recherche est le thème étudié dans un travail universitaire.'),
  'Bilan 2 · services et démarches': communicationChoice('Dans un bâtiment public, vous cherchez le point d’information. Que demandez-vous ?', 'Où se trouve l’accueil ?', ['Quand se trouve l’accueil ?', 'Qui a pris l’accueil ?'], 'L’accueil est le service où l’on peut demander des renseignements.'),
  'Téléphoner': communicationText('Si la personne est absente, je peux lui laisser un ___.', 'message', 'Laisser un message permet de transmettre une information quand la personne n’est pas disponible.'),
  'Prendre et déplacer un rendez-vous': communicationText('Avant de partir, je vais ___ l’heure de notre rendez-vous.', 'confirmer', 'Confirmer l’heure permet de vérifier que les deux personnes ont la même information.'),
  'Demander de faire quelque chose': communicationChoice('Vous demandez à un collègue de fermer la porte sans lui donner un ordre. Que dites-vous ?', 'Est-ce que tu pourrais fermer la porte, s’il te plaît ?', ['Ferme la porte immédiatement !', 'Tu as fermé la porte hier.'], 'Le conditionnel transforme la consigne en demande polie.'),
  'Donner des instructions': communicationText('Pour interdire à un enfant de courir : ___ cours pas dans le couloir.', 'Ne', 'La négation à l’impératif encadre le verbe avec ne… pas.'),
  'Insister': communicationChoice('Quelle phrase explique pourquoi une réponse est urgente ?', 'Il me faut la confirmation aujourd’hui, car je pars demain.', ['Répondez parce que je vous le dis.', 'La confirmation a une couleur urgente.'], 'La conjonction car introduit une raison qui justifie l’urgence.'),
  'Contester': communicationText('Pour signaler un problème, dites : « Il y a une ___ sur la facture. »', 'erreur', 'Erreur nomme une information incorrecte à corriger.'),
  'Formuler une plainte': communicationText('Cela fait deux jours ___ le robinet fuit.', 'que', 'Cela fait… que indique depuis combien de temps une situation dure.'),
  'Bilan 3 · réclamations et échanges': communicationChoice('Vous appelez un service au sujet d’un problème. Quelle entrée est claire ?', 'Je vous appelle au sujet d’une erreur sur mon dossier.', ['Je vous appelle pour parler de la météo de 1998.', 'Mon dossier est dans la rue.'], 'La formule au sujet de précise immédiatement l’objet de l’appel.'),
  'Tutoyer ou vouvoyer': communicationChoice('Complétez la phrase au vouvoiement : « ___ avez votre rendez-vous à midi. »', 'Vous', ['Tu', 'Ils'], 'Vous s’emploie avec avez pour s’adresser poliment à une personne ou à plusieurs.'),
  'S’excuser et excuser': communicationText('Après avoir marché sur le pied de quelqu’un : « Excusez-moi de vous avoir ___. »', 'bousculé', 'Bousculer décrit le fait de heurter involontairement quelqu’un.'),
  'Vérifier et contrôler': communicationText('Avant de partir, tu as ___ pris les clés ?', 'bien', 'Bien dans cette question sert à vérifier qu’une action attendue a été faite.'),
  'Affirmer ou nier': communicationText('« Absolument ___, je n’ai pas touché au dossier. »', 'pas', 'Absolument pas renforce une réponse négative.'),
  'Faire des compliments': communicationText('___ jolie robe ! (exclamation au féminin)', 'Quelle', 'Quelle s’accorde avec le nom féminin singulier robe.'),
  'Féliciter et consoler': communicationText('Je te ___ pour l’obtention de ton diplôme.', 'félicite', 'Féliciter quelqu’un pour une réussite exprime une réaction positive.'),
  'Bavarder': communicationText('Pour relancer une conversation familière : « Quoi de ___ ? »', 'neuf', 'Quoi de neuf ? est une question courante pour prendre des nouvelles.'),
  'Bilan 4 · relations et conversation': communicationChoice('On vous fait un compliment. Quelle réponse est naturelle ?', 'Merci, c’est très gentil.', ['Je vous en prie, j’ai perdu mes clés.', 'Je voudrais changer de réservation.'], 'Remercier est une réponse naturelle à un compliment.'),
  'Proposer': communicationText('___ on allait boire un café après le cours ?', 'Et si', 'Et si + imparfait introduit une proposition.'),
  'Inviter': communicationText('Nous vous ___ à déjeuner dimanche. (proposer de venir)', 'invitons', 'Inviter quelqu’un à déjeuner signifie lui proposer de partager un repas.'),
  'Accueillir': communicationText('Il y a du pain sur la table, servez-___.', 'vous', 'Servez-vous est une invitation à prendre quelque chose.'),
  'Exprimer la surprise': communicationChoice('Vous apprenez une nouvelle inattendue. Quelle réaction exprime la surprise ?', 'Ça alors !', ['C’est prévu depuis des mois.', 'Je suis tout à fait d’accord.'], 'Ça alors ! marque une réaction de surprise.'),
  'Regretter et reprocher': communicationText('J’aurais ___ lui téléphoner avant de partir.', 'dû', 'J’aurais dû + infinitif exprime un regret sur une action passée.'),
  'Bilan 5 · projets et réactions': communicationChoice('Un ami annonce une réussite. Quelle réponse convient ?', 'Bravo, tu l’as bien mérité !', ['Je suis désolé pour toi.', 'Je ne partage pas ton opinion.'], 'Bravo félicite la personne pour sa réussite.'),
  'Dire du bien': communicationText('J’ai beaucoup ___ ce spectacle, surtout la musique.', 'apprécié', 'Apprécier signifie aimer ou trouver quelque chose de qualité.'),
  'Critiquer': communicationText('Ce ___ me gêne, c’est le bruit pendant le film.', 'qui', 'Ce qui reprend ici la chose qui dérange : le bruit.'),
  'Demander et donner des conseils': communicationText('Je te conseille ___ appeler le secrétariat demain.', 'de', 'Conseiller à quelqu’un de + infinitif introduit le conseil.'),
  'Demander ou donner une opinion': communicationText('À mon ___, ce projet mérite d’être étudié.', 'avis', 'À mon avis introduit le point de vue de la personne qui parle.'),
  'Exprimer accord et désaccord': communicationText('Je suis tout à fait d’___ avec cette proposition.', 'accord', 'Être d’accord signifie partager le même avis.'),
  'Parler de ses intentions et de ses espoirs': communicationText('Elle envisage d’___ une maison près de la mer.', 'acheter', 'Envisager de + infinitif exprime un projet envisagé.'),
  'Bilan 6 · opinions et projets': communicationChoice('Vous n’êtes pas convaincu(e) par une proposition. Quelle réponse exprime un désaccord nuancé ?', 'Je comprends l’idée, mais je ne suis pas tout à fait d’accord.', ['Je suis absolument d’accord avec tout.', 'Je ne veux entendre aucune explication.'], 'La phrase exprime une réserve tout en reconnaissant le point de vue de l’autre.'),
};

const communicationPageContexts = {
  8: 'Acheter chez le boucher',
  10: 'Choisir des produits chez le traiteur',
  12: 'Commander à la pâtisserie',
  14: 'Choisir un repas au restaurant',
  16: 'Demander un prix chez le marchand de journaux',
  18: 'Négocier au marché aux puces',
  20: 'Acheter du tissu',
  22: 'Modifier une table au restaurant',
  24: 'Demander conseil à la banque',
  26: 'Échanger un vêtement',
  29: 'Hésiter chez le coiffeur',
  31: 'Choisir un parfum à offrir',
  33: 'Comparer des vêtements',
  35: 'Comparer des appareils ménagers',
  39: 'Se renseigner dans un centre de thalassothérapie',
  41: 'Retrouver un objet au supermarché',
  43: 'Demander un itinéraire en ville',
  45: 'Chercher un logement',
  47: 'Présenter les richesses d’une région',
  49: 'Préparer une randonnée',
  51: 'Souscrire une ligne téléphonique',
  53: 'Résilier un bail',
  55: 'Comprendre le fonctionnement d’un cinéma',
  57: 'Expliquer une interruption de transport',
  59: 'Déclarer un vol au commissariat',
  61: 'Faire une déclaration à l’assurance',
  63: 'Demander un conseil à la pharmacie',
  65: 'Décrire des symptômes au médecin',
  67: 'Parler de la vie étudiante',
  69: 'Préciser un sujet de recherche',
  73: 'Joindre un interlocuteur au standard',
  75: 'Demander à parler à une personne',
  77: 'Proposer un déjeuner',
  79: 'Reporter un rendez-vous',
  81: 'Demander de l’aide pour du bricolage',
  83: 'Expliquer une panne au mécanicien',
  85: 'Demander un service à une voisine',
  87: 'Donner une consigne au jardin public',
  89: 'Transmettre une consigne au bureau',
  91: 'Insister sur une demande dans la rue',
  93: 'Demander un passeport à la préfecture',
  95: 'Contester une livraison',
  97: 'Signaler une fuite d’eau',
  99: 'Se plaindre d’un appareil défectueux',
  101: 'Parler du bruit avec des voisins',
  105: 'Choisir le tutoiement ou le vouvoiement',
  107: 'Parler du vouvoiement en famille',
  109: 'Présenter des excuses après un incident',
  111: 'Vérifier les préparatifs d’un voyage',
  113: 'Affirmer son point de vue dans une conversation',
  115: 'Répondre à une demande de contrôle',
  117: 'Faire un compliment sur un chien',
  119: 'Complimenter une robe',
  121: 'Apprécier un appartement',
  123: 'Féliciter une réussite',
  125: 'Consoler après un examen raté',
  127: 'Bavarder dans un ascenseur',
  129: 'Reprendre contact avec un collègue',
  131: 'Présenter des amis',
  135: 'Proposer une solution à un malentendu',
  137: 'Proposer une sortie à la mer',
  139: 'Inviter des amis à dîner',
  141: 'S’excuser de ne pas pouvoir venir',
  143: 'Accueillir des invités',
  145: 'Proposer de se servir',
  147: 'Prendre congé en fin de soirée',
  149: 'Réagir à une rencontre inattendue',
  151: 'Partager une nouvelle surprenante',
  153: 'Exprimer le regret d’une occasion manquée',
  155: 'Formuler un reproche entre amis',
  159: 'Donner son avis sur un film',
  161: 'Dire du bien d’une personne',
  163: 'Décrire une vocation professionnelle',
  165: 'Critiquer une œuvre sans attaquer son public',
  167: 'Exprimer une opinion sur une personne',
  169: 'Donner son avis sur la vie à Paris',
  171: 'Demander conseil avant un entretien',
  173: 'Chercher une solution à un problème scolaire',
  175: 'Demander conseil dans une relation difficile',
  177: 'Demander une opinion sur un projet',
  179: 'Discuter du multilinguisme',
  181: 'Débattre d’un projet de route',
  183: 'Parler d’un projet de maison à la campagne',
  187: 'S’orienter lors d’un trajet',
  188: 'Organiser une réunion professionnelle',
  189: 'Choisir entre résidence principale et secondaire',
  190: 'Signaler un service de rendez-vous inefficace',
  191: 'Raconter un incident troublant',
  192: 'Réagir à une coïncidence et retrouver un prénom',
  193: 'Évaluer le déroulement d’une réunion',
  194: 'Signaler une erreur dans une réservation avec vue',
  195: 'Aborder un problème de voisinage avec tact',
};

const communicationLegacyProgressIds = {
  14: ['commander-restaurant'],
  22: ['voyage-reservation'],
  43: ['se-deplacer-ville'],
  63: ['sante-pharmacie'],
  139: ['inviter-repondre'],
  191: ['raconter-weekend'],
};

const communicationPageQuestionFrames = [
  (context) => `Dans l’échange « ${context} »,`,
  (context) => `Pour réussir la situation « ${context.toLocaleLowerCase('fr')} »,`,
  (context) => `Réemploi en contexte « ${context.toLocaleLowerCase('fr')} » :`,
  (context) => `À propos de « ${context.toLocaleLowerCase('fr')} »,`,
];

const communicationActivityQuestions = {
  187: [
    communicationChoice('Vous avez pris la mauvaise rue. Quelle demande aide un passant à vous orienter ?', 'Pourriez-vous m’indiquer le chemin vers la place centrale ?', ['Pouvez-vous me réserver une chambre ?', 'À quelle heure ferme la pharmacie ?'], 'Indiquer le chemin demande une direction vers un lieu précis.'),
    communicationText('Suivez l’avenue jusqu’au pont, puis tournez ___ droite.', 'à', 'On dit tourner à droite.'),
    communicationChoice('Un passant explique que le musée est tout près. Quelle réponse confirme que vous avez compris ?', 'Donc, je continue jusqu’au prochain carrefour ?', ['Donc, je résilie mon abonnement ?', 'Donc, je commande deux desserts ?'], 'Reformuler une étape de l’itinéraire permet de vérifier qu’on l’a comprise.'),
    communicationText('Pour arriver au centre, vous devez ___ cette route jusqu’à la rivière.', 'suivre', 'Suivre une route signifie continuer le long de cet itinéraire.'),
  ],
  188: [
    communicationChoice('Vous organisez une rencontre professionnelle. Quelle information faut-il préciser au lieu qui vous reçoit ?', 'Le nombre de participants et la disposition de la salle.', ['Le nom de votre médecin et son adresse.', 'La taille de votre dernier achat.'], 'La capacité et l’organisation de la salle sont utiles pour préparer une réunion.'),
    communicationText('Avant de confirmer le budget, demandez un ___.', 'devis', 'Un devis indique le coût prévu d’une prestation.'),
    communicationChoice('Le repas doit suivre la réunion. Quelle question permet de planifier le service ?', 'À quelle heure la salle sera-t-elle disponible pour le déjeuner ?', ['Quelle est la couleur du menu ?', 'Qui a payé le train hier ?'], 'L’horaire de disponibilité aide à organiser la suite de la réunion.'),
    communicationText('Pour finaliser l’organisation, je vous laisse mes ___.', 'coordonnées', 'Les coordonnées permettent au prestataire de recontacter l’organisateur.'),
  ],
  189: [
    communicationChoice('Vous cherchez un logement pour y vivre toute l’année. Quel critère est pertinent ?', 'La distance entre le logement et votre lieu de travail.', ['La date de sortie du dernier film.', 'La quantité de peinture dans une boutique.'], 'La distance quotidienne est un critère utile pour choisir une résidence principale.'),
    communicationText('Avant de signer, demandez le montant du ___.', 'loyer', 'Le loyer est la somme payée pour occuper un logement.'),
    communicationChoice('Vous souhaitez savoir si un appartement est encore libre. Que demandez-vous ?', 'Le logement est-il toujours disponible ?', ['Le logement est-il bien repassé ?', 'Le logement sait-il cuisiner ?'], 'Disponible signifie que le logement peut encore être loué.'),
    communicationText('Pour comparer les options, précisez le quartier où vous ___ vivre.', 'souhaitez', 'Souhaiter exprime le choix ou le projet du futur locataire.'),
  ],
  190: [
    communicationChoice('Un service n’a pas respecté l’heure convenue. Quelle entrée d’appel est claire et courtoise ?', 'Je vous appelle au sujet du rendez-vous qui n’a pas été honoré.', ['Je vous appelle pour parler de la météo.', 'Je vous appelle afin de commander un gâteau.'], 'Au sujet de présente clairement le motif de l’appel.'),
    communicationText('Vous demandez à rester en ligne : « Ne ___ pas, s’il vous plaît. »', 'quittez', 'Ne quittez pas est une formule polie pour demander à la personne de rester en ligne.'),
    communicationChoice('Vous expliquez que vous avez un problème de temps. Quel mot convient ?', 'Je suis débordé(e) aujourd’hui.', ['Je suis servi(e) au restaurant.', 'Je suis localisé(e) dans le menu.'], 'Être débordé signifie avoir trop de choses à faire.'),
    communicationText('Pour proposer une solution, demandez si un autre créneau est ___.', 'disponible', 'Disponible signifie qu’un créneau peut être choisi.'),
  ],
  191: [
    communicationChoice('Vous racontez la disparition de votre téléphone. Quelle phrase décrit clairement l’événement ?', 'On m’a volé mon téléphone dans le bus.', ['J’ai prêté mon téléphone à ma voisine.', 'J’ai acheté un téléphone pour le bus.'], 'La tournure on m’a volé indique que vous êtes victime du vol.'),
    communicationText('Pour le signalement, précisez le lieu et le moment où le vol s’est ___.', 'produit', 'Se produire signifie arriver ou avoir lieu.'),
    communicationChoice('Un ami vous raconte qu’il a été victime d’un vol. Quelle réaction est empathique ?', 'Je suis désolé(e), ça a dû être très désagréable.', ['C’est une bonne nouvelle pour toi !', 'Tu devrais changer de sujet immédiatement.'], 'La phrase reconnaît l’expérience difficile et exprime de la compassion.'),
    communicationText('Je me suis fait ___ mon téléphone dans le bus. (voler)', 'voler', 'Après se faire, on emploie l’infinitif du verbe qui décrit l’action subie.'),
  ],
  192: [
    communicationChoice('Vous croisez quelqu’un dont vous avez oublié le prénom. Quelle phrase reste polie ?', 'Pardon, pourriez-vous me rappeler votre prénom ?', ['Je connais votre prénom mais je refuse de le dire.', 'Vous avez quel âge déjà ?'], 'Demander poliment de rappeler le prénom évite de prétendre s’en souvenir.'),
    communicationText('Pour prendre des nouvelles d’une connaissance : « Qu’est-ce que tu ___ ? »', 'deviens', 'Qu’est-ce que tu deviens ? est une question familière pour prendre des nouvelles.'),
    communicationChoice('Vous vous souvenez enfin du prénom. Quelle réaction exprime la surprise avec chaleur ?', 'Ah oui, bien sûr, quel plaisir de te revoir !', ['Je souhaite annuler ton abonnement.', 'Le rendez-vous est à la pharmacie.'], 'La réponse reconnaît la rencontre et exprime le plaisir de revoir la personne.'),
    communicationText('Complétez la formule pour présenter quelqu’un : « Je te ___ mon collègue Alex. »', 'présente', 'Présenter une personne consiste à la faire connaître à son interlocuteur.'),
  ],
  193: [
    communicationChoice('Vous voulez connaître l’avis d’un collègue sur une rencontre. Quelle question poser ?', 'Qu’avez-vous pensé de la réunion ?', ['Combien pèse la réunion ?', 'Où avez-vous acheté la réunion ?'], 'Penser de quelque chose permet de demander une opinion.'),
    communicationText('À mon ___, nous devrions mieux répartir le temps de parole.', 'avis', 'À mon avis introduit le point de vue de la personne qui parle.'),
    communicationChoice('Vous critiquez le déroulement sans attaquer vos collègues. Quelle phrase est constructive ?', 'Les sujets ont été intéressants, mais il manquait un ordre du jour.', ['Personne ici ne sait travailler.', 'Je refuse d’écouter les autres.'], 'La phrase porte sur un élément concret de l’organisation et suggère un axe d’amélioration.'),
    communicationText('Pour nuancer votre réponse : « Je suis d’accord, ___ il faut prévoir plus de temps. »', 'mais', 'Mais introduit une réserve ou un contraste avec l’accord précédent.'),
  ],
  194: [
    communicationChoice('Vous arrivez dans un hôtel et la chambre ne correspond pas à la réservation. Que dites-vous ?', 'Je crois qu’il y a une erreur dans notre réservation.', ['Je voudrais acheter une table de cuisine.', 'Je suis venu pour demander mon itinéraire.'], 'La phrase décrit le problème et permet au personnel de vérifier la réservation.'),
    communicationText('Nous nous sommes ___ de bâtiment ; l’hôtel est de l’autre côté de la ville.', 'trompés', 'Se tromper signifie faire une erreur ; le participe passé s’accorde avec nous.'),
    communicationChoice('Vous souhaitez demander une solution sans accuser le personnel. Quelle phrase convient ?', 'Pourriez-vous vérifier s’il reste une chambre avec vue ?', ['Vous avez forcément caché la mer.', 'Changez tout sans m’expliquer.'], 'Le conditionnel rend cette demande polie et précise.'),
    communicationText('La chambre ___ donner sur la mer, mais la vue est sur la cour. (être censée)', 'devait', 'Devait donner exprime ce qui était prévu ou attendu.'),
  ],
  195: [
    communicationChoice('Vous parlez à un parent du bruit causé par son adolescent. Quelle ouverture est respectueuse ?', 'Excusez-moi, je voulais vous parler du bruit le soir.', ['Votre fils est insupportable et vous aussi.', 'Je viens vous vendre un billet de train.'], 'La formule présente le sujet avec tact sans attaquer la famille.'),
    communicationText('Pour montrer que la situation continue : « Le bruit ___ depuis plusieurs semaines. »', 'dure', 'Durer indique qu’une situation continue pendant une période.'),
    communicationChoice('Quelle demande exprime clairement une solution souhaitée ?', 'Pourriez-vous lui demander de baisser le volume après vingt-deux heures ?', ['Vous devez déménager immédiatement.', 'Je ne veux pas expliquer le problème.'], 'La demande précise l’action et le moment souhaités.'),
    communicationText('Le voisin vient vous parler ___ du bruit qui gêne les autres habitants.', 'à cause', 'À cause de introduit la raison d’une démarche ; ici, « à cause du bruit ».'),
  ],
};

const communicationLessons = [];
communicationUnits.forEach((unit) => {
  for (let page = unit.start; page <= unit.end; page += 1) {
    const context = communicationPageContexts[page]
      || `Exercices page ${page} · ${unit.title.toLocaleLowerCase('fr')}`;
    const practicePage = page % 2 !== 0;
    const unitQuestions = [...unit.questions, communicationAdditionalQuestions[unit.title]];
    const rotation = page % unitQuestions.length;
    const pageQuestions = unitQuestions.slice(rotation).concat(unitQuestions.slice(0, rotation));
    communicationLessons.push({
      id: `communication-page-${page}`,
      title: `Page ${page} · ${context}`,
      goal: practicePage
        ? `Réinvestir les expressions de « ${unit.title} » à la page ${page} dans des échanges brefs et précis.`
        : `${unit.goal} Mise en situation : ${context.toLocaleLowerCase('fr')}.`,
      sourcePages: page,
      ...(communicationLegacyProgressIds[page]
        ? { legacyProgressIds: communicationLegacyProgressIds[page] }
        : {}),
      explanation: unit.explanation,
      questions: pageQuestions.map((question, index) => ({
        ...question,
        prompt: `${communicationPageQuestionFrames[(page + index) % communicationPageQuestionFrames.length](context)} ${question.prompt.replace(/\{scene\}/g, context)}`,
      })),
    });
  }
});

[
  {
    start: 187, end: 195, title: 'Activités communicatives',
    explanation: [
      'Dans un échange long, écoutez le besoin de l’autre, apportez une information précise puis vérifiez que la solution convient.',
      'Ces mises en situation combinent les stratégies du cours : demander, expliquer, réagir, proposer et reformuler avec le registre approprié.',
    ],
  },
].forEach((range) => {
  for (let page = range.start; page <= range.end; page += 1) {
    const context = communicationPageContexts[page];
    const activityQuestionSet = communicationActivityQuestions[page];
    const rotation = page % activityQuestionSet.length;
    const rotatedQuestions = activityQuestionSet.slice(rotation).concat(activityQuestionSet.slice(0, rotation));
    communicationLessons.push({
      id: `communication-page-${page}`,
      title: `Page ${page} · ${context}`,
      goal: `Mener l’échange de la page ${page} en présentant le besoin, en réagissant et en vérifiant la solution.`,
      sourcePages: page,
      ...(communicationLegacyProgressIds[page]
        ? { legacyProgressIds: communicationLegacyProgressIds[page] }
        : {}),
      explanation: range.explanation,
      questions: rotatedQuestions.map((question, index) => ({
        ...question,
        prompt: `${communicationPageQuestionFrames[(page + index) % communicationPageQuestionFrames.length](context)} ${question.prompt}`,
      })),
    });
  }
});

[
  {
    id: 'communication-page-196',
    title: 'Page 196 · Répondre aux échanges courants',
    goal: 'Réviser les réponses adaptées à une demande, une invitation, un paiement ou une excuse.',
    sourcePages: 196,
    explanation: [
      'Une réponse appropriée reprend l’intention de la question : préciser une quantité, accepter une proposition, indiquer un moyen de paiement ou rassurer après une excuse.',
      'Pour répondre naturellement, donnez l’information demandée et ajoutez une précision seulement si elle aide l’échange.',
    ],
    questions: [
      communicationChoice('On vous demande combien de citrons il faut pour la recette. Quelle réponse est précise ?', 'Il m’en faudrait quatre.', ['Je les ai posés sur la table.', 'Le citron est très jaune.'], 'En reprend le nom déjà mentionné et quatre donne la quantité demandée.'),
      communicationChoice('Une amie propose une sortie au musée. Vous êtes partant(e). Que répondez-vous ?', 'Avec plaisir, samedi me convient.', ['Je ne sais plus où sont mes clés.', 'Je paie par carte bancaire.'], 'La réponse accepte la proposition et confirme une date possible.'),
      communicationChoice('Le caissier demande votre moyen de paiement. Quelle réponse convient ?', 'Je vais payer par carte.', ['J’en ai pour une heure.', 'Il se fait tard.'], 'La carte est un moyen de paiement et répond directement à la question.'),
      communicationChoice('Un collègue s’excuse d’avoir interrompu la réunion. Quelle réponse apaise ?', 'Ce n’est pas grave, nous pouvons reprendre.', ['Je voudrais résilier mon bail.', 'Je ne sais plus où je l’ai mis.'], 'Ce n’est pas grave accepte l’excuse et la suite propose de continuer.'),
    ],
  },
  {
    id: 'communication-page-197',
    title: 'Page 197 · Reformuler et reconnaître les situations',
    goal: 'Formuler une question utile, reformuler une phrase et identifier le contexte d’un échange.',
    sourcePages: 197,
    explanation: [
      'Une réponse donne souvent un indice sur la question attendue : une durée appelle « combien de temps ? », tandis qu’une demande de conseil appelle une question sur la situation.',
      'Pour reformuler, gardez le même sens avec des mots différents. Le contexte aide à distinguer une réclamation, une invitation, une demande de renseignement ou une conversation familière.',
    ],
    questions: [
      communicationChoice('Quelqu’un répond : « Le trajet devrait durer environ deux heures. » Quelle question pourrait-il avoir entendue ?', 'Combien de temps dure le trajet ?', ['À qui appartient le trajet ?', 'De quelle couleur est le trajet ?'], 'La réponse indique une durée, donc la question porte sur le temps nécessaire.'),
      communicationChoice('Choisissez une reformulation de « Quelqu’un a pris mon sac sans me demander ».', 'On m’a volé mon sac.', ['J’ai prêté mon sac à un ami.', 'J’ai oublié mon sac chez moi.'], 'Voler un sac signifie le prendre sans l’autorisation de son propriétaire.'),
      communicationChoice('Un client dit : « Ce vase ancien, vous le vendez à quel prix ? » Dans quel contexte ?', 'Il négocie ou achète dans une boutique d’antiquités.', ['Il prend rendez-vous chez le médecin.', 'Il demande un itinéraire à un passant.'], 'La question sur le prix d’un vase correspond à un échange commercial.'),
      communicationChoice('Après plusieurs appels sans réponse, quelle phrase exprime naturellement l’impatience ?', 'Ça commence à bien faire !', ['Je vous en prie, entrez.', 'J’espère que le film vous plaira.'], 'Ça commence à bien faire exprime l’agacement devant une situation répétée.'),
    ],
  },
  {
    id: 'communication-page-198',
    title: 'Page 198 · Choisir la tournure juste',
    goal: 'Vérifier des expressions idiomatiques, les verbes adaptés et les réactions à une nouvelle.',
    sourcePages: 198,
    explanation: [
      'Les expressions toutes faites ne se traduisent pas mot à mot : « il se fait tard » annonce qu’il est temps de partir, et « je n’en reviens pas » exprime une grande surprise.',
      'Choisissez le verbe qui correspond à l’action : résilier un contrat, faire des études ou se faire voler un objet. Un contexte précis aide à repérer la tournure correcte.',
    ],
    questions: [
      communicationChoice('Vous allez mettre fin à votre contrat de location. Quel verbe employer ?', 'Je voudrais résilier mon bail.', ['Je voudrais repeindre mon bail.', 'Je voudrais emprunter mon bail.'], 'Résilier signifie mettre fin à un contrat.'),
      communicationChoice('Un étudiant explique son parcours. Quelle phrase est correcte ?', 'Je fais des études de médecine.', ['Je fais des examens de médecine toute l’année.', 'Je suis des études de médecine hier.'], 'On dit faire des études pour parler d’un cursus.'),
      communicationChoice('Vous avez découvert une nouvelle incroyable. Quelle réaction convient ?', 'Je n’en reviens pas !', ['Je m’en vais de la vie !', 'Je ne reviens pas le courrier.'], 'Je n’en reviens pas exprime une très grande surprise.'),
      communicationChoice('Il est tard et vous prenez congé. Que dites-vous ?', 'Il se fait tard, je vais rentrer.', ['Il se passe tard, je rentre hier.', 'Il s’est fait une heure.'], 'Il se fait tard est une expression naturelle pour signaler l’heure avancée.'),
    ],
  },
  {
    id: 'communication-page-199',
    title: 'Page 199 · Consolider les réponses et les expressions',
    goal: 'Réinvestir les réponses-types de l’évaluation et vérifier les tournures en contexte.',
    sourcePages: 199,
    explanation: [
      'Pour corriger une évaluation, vérifiez que chaque réponse correspond à la question et que la formule choisie exprime la bonne intention.',
      'Une même situation peut appeler plusieurs réponses possibles. Gardez le sens, le registre et la construction grammaticale adaptés au contexte.',
    ],
    questions: [
      communicationText('Complétez la réponse sur la durée : « Le travail prendra environ une heure. » — J’___ pour une heure environ.', 'en aurai', 'Avoir pour une durée signifie qu’une activité prendra ce temps : j’en aurai pour une heure.'),
      communicationChoice('Un ami s’excuse de vous avoir fait attendre. Quelle réponse le rassure ?', 'Je vous en prie, il n’y a pas de mal.', ['Je voudrais résilier mon abonnement.', 'Ça me ferait plaisir de régler en espèces.'], 'Je vous en prie et il n’y a pas de mal sont des réponses naturelles à des excuses.'),
      communicationText('Complétez l’expression de l’heure : Il se ___ tard, nous devrions partir.', 'fait', 'L’expression figée est « il se fait tard ».'),
      communicationChoice('Vous voulez annoncer que vous allez arrêter votre contrat de location. Quelle phrase est adaptée ?', 'Je vous préviens que je vais résilier mon bail.', ['Je vous préviens que je vais inviter mon bail.', 'Je vous préviens que je vais comparer mon bail.'], 'Résilier son bail signifie mettre fin au contrat de location.'),
    ],
  },
].forEach((lesson) => communicationLessons.push(lesson));

window.eduardingoCourses.push({
  bookId: 'a2-communication',
  level: 'A2-B1',
  category: 'Comunicación',
  title: 'Communication progressive · Intermédiaire',
  name: 'Se débrouiller en français',
  description: 'Des leçons page par page pour demander, expliquer, réagir et échanger avec tact dans des situations de la vie courante.',
  lessons: communicationLessons,
  finalTest: [
    communicationChoice('Au marché, vous demandez une quantité avec politesse. Quelle phrase convient ?', 'Il me faudrait un kilo de pommes, s’il vous plaît.', ['Donne-moi pommes hier.', 'Je pommes un kilo.'], 'Il me faudrait formule un besoin avec courtoisie.'),
    communicationText('Complétez : Je ne partage pas cet ___, car le délai est trop court.', 'avis', 'On dit partager un avis pour parler d’un point de vue.'),
    communicationChoice('Vous devez déplacer un rendez-vous. Quelle phrase est adaptée ?', 'Je suis désolé(e), pouvons-nous le reporter à jeudi ?', ['Je le rendez-vous demain hier.', 'Venez au rendez-vous sans date.'], 'Reporter signifie déplacer à plus tard ; la demande propose une nouvelle date.'),
    communicationText('Complétez : Pourriez-vous me ___ à quelle heure le service ouvre ?', 'renseigner', 'Renseigner quelqu’un permet de lui fournir l’information demandée.'),
    communicationChoice('Vous n’êtes pas d’accord et souhaitez rester respectueux. Que dites-vous ?', 'Je ne partage pas cet avis ; voici pourquoi.', ['Vous avez tort et je ne vous écoute pas.', 'Je suis d’accord avec tout.'], 'La phrase exprime un désaccord et ouvre la possibilité de l’expliquer.'),
    communicationText('Complétez : J’espère ___ une solution avant la fin de la semaine.', 'trouver', 'Espérer est suivi de l’infinitif lorsque le sujet reste le même.'),
    communicationChoice('Une personne vous invite mais vous êtes indisponible. Quelle réponse est attentionnée ?', 'Merci pour l’invitation ; je ne peux pas, mais une autre fois avec plaisir.', ['Non.', 'Je viendrai hier.'], 'Remercier puis proposer une autre occasion permet de refuser avec tact.'),
    communicationChoice('Vous donnez une consigne à plusieurs personnes. Quelle phrase est correcte ?', 'Prenez la rue à gauche après le feu.', ['Prends la rue après le feu hier.', 'Vous prenez à gauche demain ?'], 'Prenez est l’impératif adressé à vous.'),
    communicationText('Complétez : Je me suis fait ___ mon sac dans le train. (voler)', 'voler', 'Dans se faire + infinitif, on emploie ici l’infinitif voler.'),
  ],
});
