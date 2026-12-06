window.eduardingoCourses = window.eduardingoCourses || [];

const advancedChoice = (prompt, choices, answer, explanation) => ({
  type: 'choice',
  prompt,
  choices,
  answer,
  explanation,
});

const advancedText = (prompt, answer, explanation) => ({
  type: 'text',
  prompt,
  answer,
  explanation,
});

const c1Lessons = [
  {
    id: 'nuancer-une-these',
    title: 'C1 · Concéder et nuancer une thèse',
    goal: 'Défendre une idée en reconnaissant les limites d’un argument.',
    explanation: ['La concession admet un fait ou un argument avant de formuler une réserve : « certes…, toutefois… », « bien que… » ou « il n’en demeure pas moins que… ».', 'Bien que et quoique sont suivis du subjonctif.'],
    questions: [
      advancedChoice('Quelle phrase concède un point avant de défendre une réserve ?', ['Certes, le coût est élevé ; toutefois, le projet reste réalisable.', 'Le coût est élevé parce que le projet est utile.', 'Le projet est réalisable, donc son coût est élevé.'], 'Certes, le coût est élevé ; toutefois, le projet reste réalisable.', 'Certes introduit la concession et toutefois annonce la réserve.'),
      advancedText('Bien que la mesure ___ coûteuse, elle reste pertinente.', 'soit', 'Bien que appelle le subjonctif : « soit ».'),
      advancedChoice('« Il n’en demeure pas moins que » sert surtout à…', ['maintenir une réserve malgré ce qui précède.', 'annoncer une conséquence certaine.', 'introduire une chronologie.'], 'maintenir une réserve malgré ce qui précède.', 'Cette locution réaffirme une réserve après une concession.'),
      advancedText('Complétez : Le résultat est encourageant ; ___, il reste provisoire.', 'néanmoins', 'Néanmoins marque une opposition ou une réserve.'),
    ],
  },
  {
    id: 'essai-argumentatif',
    title: 'C1 · Structurer un essai argumentatif',
    goal: 'Organiser une thèse, des arguments et une objection de façon lisible.',
    explanation: ['Une introduction pose le sujet et la question directrice ; le développement construit les arguments ; la conclusion répond clairement à la question.', 'Une objection doit être présentée fidèlement avant d’être discutée. Les connecteurs rendent le raisonnement explicite.'],
    questions: [
      advancedChoice('Quel élément convient le mieux à une introduction ?', ['La question précise à laquelle l’essai va répondre.', 'Une liste de détails sans lien avec le sujet.', 'La conclusion complète avant les arguments.'], 'La question précise à laquelle l’essai va répondre.', 'La problématique délimite le raisonnement de l’essai.'),
      advancedText('Complétez : La mesure est efficace ; ___, son coût doit être évalué.', 'cependant', 'Cependant introduit une réserve qui nuance l’argument.'),
      advancedChoice('À quoi sert principalement un contre-argument ?', ['À examiner une objection pertinente à la thèse.', 'À répéter la thèse avec d’autres mots.', 'À ajouter un exemple sans rapport.'], 'À examiner une objection pertinente à la thèse.', 'Un contre-argument met la thèse à l’épreuve et renforce la discussion.'),
      advancedChoice('Quelle conclusion est la plus solide ?', ['Elle répond à la problématique et rappelle la portée de l’argumentation.', 'Elle introduit plusieurs idées nouvelles sans les expliquer.', 'Elle recopie mot pour mot l’introduction.'], 'Elle répond à la problématique et rappelle la portée de l’argumentation.', 'La conclusion synthétise et répond sans ouvrir de nouveaux développements non traités.'),
    ],
  },
  {
    id: 'reformuler-synthetiser',
    title: 'C1 · Reformuler et synthétiser',
    goal: 'Restituer fidèlement une idée avec ses propres mots.',
    explanation: ['Une reformulation conserve le sens tout en modifiant la structure ou le lexique.', 'Une synthèse hiérarchise les idées essentielles de plusieurs passages et évite les détails secondaires ainsi que les jugements personnels.'],
    questions: [
      advancedChoice('Quelle démarche respecte le mieux une synthèse ?', ['Regrouper les idées communes et signaler les désaccords importants.', 'Juxtaposer toutes les phrases dans l’ordre.', 'Ajouter son avis sans le distinguer des sources.'], 'Regrouper les idées communes et signaler les désaccords importants.', 'La synthèse organise les idées et rend visibles les convergences et divergences.'),
      advancedText('Reformulez « la décision a été reportée » en utilisant le nom « report » : Le ___ de la décision a été annoncé.', 'report', 'Le nom report exprime l’action de reporter.'),
      advancedChoice('Dans une synthèse, une citation longue doit généralement être…', ['remplacée par une reformulation fidèle, sauf si ses mots sont indispensables.', 'recopiée intégralement à chaque paragraphe.', 'transformée sans tenir compte de son sens.'], 'remplacée par une reformulation fidèle, sauf si ses mots sont indispensables.', 'La synthèse privilégie la reformulation et réserve la citation aux formulations nécessaires.'),
      advancedText('Complétez : Les deux rapports convergent ___ la nécessité de mieux informer le public.', 'sur', 'On converge sur une idée ou une proposition.'),
    ],
  },
  {
    id: 'modalite-attenuation',
    title: 'C1 · Exprimer la modalité et l’atténuation',
    goal: 'Distinguer certitude, probabilité, hypothèse et prudence.',
    explanation: ['Les verbes modaux, les adverbes et le conditionnel permettent de présenter une information comme certaine, probable ou simplement possible.', 'Dans un écrit professionnel, « il semblerait que » et « pourrait » atténuent une affirmation sans la rendre vide de sens.'],
    questions: [
      advancedChoice('Quelle formulation présente une hypothèse avec prudence ?', ['Les données pourraient indiquer une évolution.', 'Les données prouvent absolument une évolution.', 'Les données ont cessé d’exister.'], 'Les données pourraient indiquer une évolution.', 'Le conditionnel pourrait marque une interprétation prudente.'),
      advancedText('Complétez : Il se peut que cette hypothèse ___ juste.', 'soit', 'Il se peut que est suivi du subjonctif.'),
      advancedChoice('« Il est probable que » exprime…', ['une forte possibilité, sans certitude absolue.', 'une impossibilité logique.', 'un ordre adressé au lecteur.'], 'une forte possibilité, sans certitude absolue.', 'Probable indique une possibilité jugée vraisemblable.'),
      advancedText('Atténuez « Vous devez revoir ce passage » avec le conditionnel : Vous ___ revoir ce passage.', 'pourriez', 'Pourriez transforme l’injonction en suggestion polie.'),
    ],
  },
  {
    id: 'registre-et-diplomatie',
    title: 'C1 · Adapter le registre et rester diplomate',
    goal: 'Choisir une formulation appropriée dans un échange formel.',
    explanation: ['Le registre formel privilégie des formulations précises, des demandes explicites et des marques de politesse adaptées.', 'La diplomatie consiste à critiquer une proposition ou un résultat sans attaquer la personne.'],
    questions: [
      advancedChoice('Quelle formulation convient à une demande formelle ?', ['Je vous saurais gré de nous transmettre le document.', 'Envoie le truc tout de suite.', 'Tu me balances ça quand ?'], 'Je vous saurais gré de nous transmettre le document.', 'Cette formule est polie et adaptée à un échange formel.'),
      advancedText('Reformulez « votre proposition est mauvaise » de manière constructive : Votre proposition mérite d’être ___ au regard de ces contraintes.', 'reconsidérée', 'Reconsidérée porte sur la proposition et évite une attaque personnelle.'),
      advancedChoice('Quelle phrase exprime un désaccord professionnel sans agressivité ?', ['Je comprends votre raisonnement ; je m’interroge toutefois sur sa faisabilité.', 'Votre raisonnement est absurde.', 'Vous n’avez rien compris.'], 'Je comprends votre raisonnement ; je m’interroge toutefois sur sa faisabilité.', 'La phrase reconnaît le point de vue puis formule une réserve précise.'),
      advancedText('Complétez la formule : Je vous prie d’___, Madame, Monsieur, mes salutations distinguées.', 'agréer', 'La formule conventionnelle est « Je vous prie d’agréer… ».'),
    ],
  },
  {
    id: 'cohesion-et-reprises',
    title: 'C1 · Assurer la cohésion et éviter les ambiguïtés',
    goal: 'Relier les phrases et reprendre un référent sans confusion.',
    explanation: ['Les pronoms et groupes nominaux de reprise assurent la cohésion, mais leur référent doit rester identifiable.', 'Un connecteur logique exprime une relation précise : opposition, cause, conséquence ou ajout.'],
    questions: [
      advancedChoice('Dans « La commission a transmis le dossier au comité ; celui-ci l’examinera lundi », « celui-ci » désigne…', ['le comité.', 'la commission.', 'le dossier.'], 'le comité.', 'Celui-ci reprend le nom masculin le plus proche : le comité.'),
      advancedText('Complétez : Le rapport comporte trois annexes. ___ dernières présentent les données détaillées.', 'Ces', 'Ces reprend au pluriel le nom féminin annexes.'),
      advancedChoice('Quelle version évite le mieux une ambiguïté ?', ['Léa a appelé Nora après sa réunion ; la réunion de Léa venait de finir.', 'Léa a appelé Nora après sa réunion.', 'Elle l’a appelée après celle-ci.'], 'Léa a appelé Nora après sa réunion ; la réunion de Léa venait de finir.', 'La reprise explicite nomme le référent au lieu de laisser sa réunion ambigu.'),
      advancedText('Complétez : Les deux options sont coûteuses. ___, la seconde est plus rapide à mettre en œuvre.', 'néanmoins', 'Néanmoins marque ici une opposition nuancée.'),
    ],
  },
  {
    id: 'connecteurs-logiques',
    title: 'C1 · Maîtriser les connecteurs logiques',
    goal: 'Exprimer avec précision cause, conséquence, opposition et concession.',
    explanation: ['« En raison de » introduit une cause ; « si bien que » introduit une conséquence ; « tandis que » peut marquer une opposition.', 'Le choix du connecteur doit correspondre à la relation logique réelle entre les deux propositions.'],
    questions: [
      advancedChoice('Quel connecteur introduit une conséquence ?', ['si bien que', 'bien que', 'tandis que'], 'si bien que', 'Si bien que introduit le résultat d’une situation.'),
      advancedText('Complétez : ___ la circulation était interrompue, les équipes sont arrivées en retard.', 'Comme', 'Comme introduit ici la cause de leur retard.'),
      advancedChoice('Quelle phrase exprime une concession ?', ['Malgré les délais, le projet a abouti.', 'À cause des délais, le projet a abouti.', 'Grâce aux délais, le projet a été retardé.'], 'Malgré les délais, le projet a abouti.', 'Malgré introduit un obstacle qui n’empêche pas le résultat.'),
      advancedText('Complétez : La demande a augmenté, ___ la production est restée stable.', 'alors que', 'Alors que marque l’opposition entre les deux évolutions.'),
    ],
  },
  {
    id: 'discours-rapporte',
    title: 'C1 · Rapporter des propos avec justesse',
    goal: 'Transformer une citation en discours indirect en respectant les temps et les repères.',
    explanation: ['Après un verbe introducteur au présent, le temps du discours direct est généralement conservé.', 'Après un verbe introducteur au passé, les temps et les repères temporels peuvent se déplacer selon le contexte.'],
    questions: [
      advancedChoice('Au présent : « Elle dit : “Je reviendrai demain.” » devient…', ['Elle dit qu’elle reviendra demain.', 'Elle dit qu’elle serait revenue la veille.', 'Elle dit de revenir demain.'], 'Elle dit qu’elle reviendra demain.', 'Le verbe introducteur est au présent : reviendra et demain sont conservés.'),
      advancedText('Au passé : « Il a annoncé : “Je partirai demain.” » → Il a annoncé qu’il ___ le lendemain.', 'partirait', 'Le futur devient généralement le conditionnel après un verbe introducteur au passé.'),
      advancedChoice('Quel verbe introducteur appelle généralement le subjonctif ?', ['Elle souhaite que nous venions.', 'Elle pense que nous venons.', 'Elle constate que nous venons.'], 'Elle souhaite que nous venions.', 'Souhaiter exprime une volonté et entraîne le subjonctif.'),
      advancedText('Transformez la question : « Où habitez-vous ? » → Il m’a demandé où j’___.', 'habitais', 'Après un verbe au passé, l’imparfait est ici la concordance attendue.'),
    ],
  },
  {
    id: 'subjonctif-et-jugement',
    title: 'C1 · Employer le subjonctif avec précision',
    goal: 'Reconnaître les contextes de volonté, de doute, de sentiment et de concession.',
    explanation: ['Le subjonctif apparaît notamment après une volonté, une nécessité, un sentiment ou certaines conjonctions.', 'Une affirmation considérée comme certaine appelle souvent l’indicatif : « je constate qu’il vient ».'],
    questions: [
      advancedChoice('Quelle phrase exige le subjonctif ?', ['Il faut que chacun puisse répondre.', 'Je constate que chacun peut répondre.', 'Il est certain que chacun peut répondre.'], 'Il faut que chacun puisse répondre.', 'Il faut que exprime la nécessité et se construit avec le subjonctif.'),
      advancedText('Complétez : Quoiqu’il ___ tard, la réunion continue.', 'soit', 'Quoique est suivi du subjonctif : « soit ».'),
      advancedChoice('Après « Je doute que », quel mode emploie-t-on généralement ?', ['Le subjonctif.', 'L’indicatif uniquement.', 'L’infinitif passé uniquement.'], 'Le subjonctif.', 'Le doute entraîne normalement le subjonctif.'),
      advancedText('Complétez : Elle est ravie que vous ___ présents.', 'soyez', 'Un sentiment portant sur une proposition appelle le subjonctif.'),
    ],
  },
  {
    id: 'nominalisation',
    title: 'C1 · Nominaliser sans alourdir',
    goal: 'Passer d’une proposition à un groupe nominal pour condenser un texte.',
    explanation: ['La nominalisation transforme une action ou une qualité en nom : « les ventes diminuent » devient « la diminution des ventes ».', 'Elle permet de condenser un raisonnement, mais l’accumulation de noms peut rendre le texte abstrait.'],
    questions: [
      advancedChoice('Quelle nominalisation correspond à « la population vieillit » ?', ['Le vieillissement de la population.', 'Le vieillissant de la population.', 'La vieille populationner.'], 'Le vieillissement de la population.', 'Vieillissement est le nom formé à partir de vieillir.'),
      advancedText('Nominalisez « les dépenses augmentent » : l’___ des dépenses.', 'augmentation', 'Augmentation est le nom correspondant au verbe augmenter.'),
      advancedChoice('Quel risque présente une nominalisation excessive ?', ['Rendre le texte abstrait et difficile à lire.', 'Supprimer toute possibilité de précision.', 'Transformer nécessairement le texte en dialogue.'], 'Rendre le texte abstrait et difficile à lire.', 'Une chaîne de noms abstraits peut alourdir et obscurcir la phrase.'),
      advancedText('Complétez : La décision a été prise après l’___ des résultats.', 'analyse', 'Analyse est le nom qui convient après « l’ ».'),
    ],
  },
  {
    id: 'debat-professionnel',
    title: 'C1 · Participer à un débat professionnel',
    goal: 'Reformuler une objection et proposer une suite constructive.',
    explanation: ['Dans un débat, reformuler l’objection permet de vérifier qu’on l’a comprise avant d’y répondre.', 'Une proposition conditionnelle ouvre une négociation : « Pourrions-nous… ? », « Il serait possible de… ».'],
    dialogue: [
      { speaker: 'Hélène', text: 'Le calendrier actuel ne laisse presque aucune marge en cas de retard.' },
      { speaker: 'Marc', text: 'Si je comprends bien, vous craignez surtout que le lancement soit compromis par un imprévu.' },
      { speaker: 'Hélène', text: 'Exactement. Pourrions-nous prévoir une journée de réserve ?' },
      { speaker: 'Marc', text: 'Cette solution me semblerait raisonnable si nous validons les livrables dès vendredi.' },
    ],
    questions: [
      advancedChoice('Quelle préoccupation Hélène exprime-t-elle ?', ['Le calendrier ne prévoit presque aucune marge en cas de retard.', 'Le budget de communication est trop élevé.', 'Les livrables ont déjà été validés.'], 'Le calendrier ne prévoit presque aucune marge en cas de retard.', 'Hélène signale le manque de marge face aux imprévus.'),
      advancedText('Marc reformule la crainte liée à un ___ qui retarderait le lancement.', 'imprévu', 'Marc parle explicitement d’un imprévu susceptible de compromettre le lancement.'),
      advancedChoice('Quelle proposition est faite ?', ['Prévoir une journée de réserve.', 'Annuler le lancement.', 'Reporter la validation d’un mois.'], 'Prévoir une journée de réserve.', 'Hélène propose une journée de réserve.'),
      advancedText('Complétez la formulation conditionnelle : ___-nous prévoir une journée de réserve ?', 'Pourrions', 'Pourrions-nous atténue la demande et ouvre la négociation.'),
    ],
  },
  {
    id: 'courriel-professionnel',
    title: 'C1 · Rédiger un courriel professionnel efficace',
    goal: 'Organiser une demande claire avec un objet, un contexte et une action attendue.',
    explanation: ['Un courriel efficace annonce son objet, donne le contexte nécessaire et formule clairement l’action attendue.', 'La formule d’appel et la clôture s’adaptent à la relation avec le destinataire.'],
    questions: [
      advancedChoice('Quel objet de courriel est le plus informatif ?', ['Validation du calendrier — retour souhaité avant le 12 juin.', 'Bonjour.', 'Une petite chose.'], 'Validation du calendrier — retour souhaité avant le 12 juin.', 'L’objet annonce le sujet et l’échéance attendue.'),
      advancedText('Complétez : Je vous remercie de bien vouloir ___ votre disponibilité avant jeudi.', 'confirmer', 'Confirmer précise l’action attendue du destinataire.'),
      advancedChoice('Quelle clôture convient à un échange formel ?', ['Je vous prie d’agréer mes salutations distinguées.', 'À plus, salut.', 'Bon courage pour la télé.'], 'Je vous prie d’agréer mes salutations distinguées.', 'Cette formule est une clôture formelle conventionnelle.'),
      advancedChoice('Quel élément améliore la lisibilité d’une demande complexe ?', ['Séparer le contexte, la demande et l’échéance.', 'Rassembler toutes les consignes dans une phrase interminable.', 'Supprimer l’objet et la salutation.'], 'Séparer le contexte, la demande et l’échéance.', 'Une organisation explicite aide le destinataire à repérer l’action attendue.'),
    ],
  },
];

const c2Lessons = [
  {
    id: 'presuppose-et-implicite',
    title: 'C2 · Repérer présupposés et sous-entendus',
    goal: 'Distinguer l’information dite, présupposée et laissée implicite.',
    explanation: ['Un présupposé est présenté comme déjà admis ; un sous-entendu dépend davantage du contexte et de l’interprétation.', 'L’analyse précise ce que la phrase affirme réellement sans confondre inférence et certitude.'],
    questions: [
      advancedChoice('« Il a cessé de contester la décision » présuppose qu’il…', ['contestait auparavant la décision.', 'n’a jamais entendu parler de la décision.', 'a pris la décision lui-même.'], 'contestait auparavant la décision.', 'Cesser de faire quelque chose présuppose que cette action avait lieu.'),
      advancedText('Dans « Même Paul a reconnu l’erreur », l’adverbe ___ présente Paul comme un cas inattendu.', 'même', 'Même signale que le cas de Paul est présenté comme surprenant.'),
      advancedChoice('Un sous-entendu se comprend principalement grâce…', ['au contexte et aux connaissances partagées.', 'à la conjugaison seule, dans tous les cas.', 'à la ponctuation, sans interprétation.'], 'au contexte et aux connaissances partagées.', 'Le contexte permet souvent d’inférer ce qui n’est pas formulé directement.'),
      advancedChoice('Quelle conclusion est la plus rigoureuse face à un sous-entendu ?', ['La présenter comme une interprétation possible, à vérifier dans le contexte.', 'La traiter automatiquement comme un fait explicite.', 'Ignorer le contexte et affirmer une intention certaine.'], 'La présenter comme une interprétation possible, à vérifier dans le contexte.', 'Un sous-entendu est une inférence, pas toujours une affirmation certaine.'),
    ],
  },
  {
    id: 'ironie-et-antiphrase',
    title: 'C2 · Interpréter ironie et antiphrase',
    goal: 'Reconnaître l’écart entre le sens littéral et l’intention contextuelle.',
    explanation: ['L’ironie peut reposer sur un décalage entre les mots et la situation ; l’antiphrase dit l’inverse de ce que le contexte fait comprendre.', 'Le ton, les faits connus et la relation entre interlocuteurs aident à interpréter sans attribuer trop vite une intention.'],
    questions: [
      advancedChoice('Après une panne générale, « Quel service irréprochable ! » relève probablement…', ['de l’antiphrase ironique.', 'd’une description technique neutre.', 'd’une concession grammaticale.'], 'de l’antiphrase ironique.', 'Le contexte négatif rend l’éloge littéral contraire à la situation.'),
      advancedText('Le décalage entre le sens littéral et le sens voulu peut produire de l’___.', 'ironie', 'L’ironie s’appuie souvent sur un décalage interprétable dans le contexte.'),
      advancedChoice('Quel indice permet le mieux de confirmer une lecture ironique ?', ['Le contraste entre l’énoncé et les faits connus.', 'La présence obligatoire d’un point d’exclamation.', 'La longueur de la phrase, à elle seule.'], 'Le contraste entre l’énoncé et les faits connus.', 'Le contraste contextuel est plus fiable qu’un signe de ponctuation isolé.'),
      advancedChoice('Pourquoi faut-il éviter de conclure à l’ironie sur le seul ton écrit ?', ['L’écrit peut ne pas transmettre l’intonation et le contexte nécessaires.', 'Le français écrit ne peut jamais être ironique.', 'L’ironie exige toujours une rime.'], 'L’écrit peut ne pas transmettre l’intonation et le contexte nécessaires.', 'Sans prosodie ni contexte, plusieurs interprétations peuvent rester possibles.'),
    ],
  },
  {
    id: 'mise-en-relief',
    title: 'C2 · Maîtriser la mise en relief',
    goal: 'Mettre en évidence un élément sans brouiller la structure de la phrase.',
    explanation: ['La structure « c’est… qui/que » focalise un constituant : « C’est Léa qui a proposé cette solution ».', '« Ce qui » reprend généralement un sujet ou une proposition ; « ce que » reprend un complément direct.'],
    questions: [
      advancedChoice('Complétez : C’est cette hypothèse ___ explique l’écart.', ['qui', 'que', 'dont'], 'qui', 'Cette hypothèse est le sujet du verbe explique : on emploie qui.'),
      advancedText('Complétez : Ce ___ nous surprend, c’est la rapidité du changement.', 'qui', 'Ce qui est sujet du verbe surprend.'),
      advancedChoice('Quelle phrase met en relief le complément direct « cette méthode » ?', ['C’est cette méthode que nous avons retenue.', 'C’est cette méthode qui nous avons retenue.', 'C’est cette méthode dont nous avons retenue.'], 'C’est cette méthode que nous avons retenue.', 'Que reprend le complément direct du verbe retenir.'),
      advancedText('Complétez : Ce ___ elle a besoin, c’est d’un délai supplémentaire.', 'dont', 'Avoir besoin de commande dont.'),
    ],
  },
  {
    id: 'collocations-precision',
    title: 'C2 · Choisir des collocations précises',
    goal: 'Associer les mots selon les usages idiomatiques du français soutenu.',
    explanation: ['Une collocation est une association de mots conventionnelle : on « formule une hypothèse », on « porte atteinte à un droit » et on « prend une décision ».', 'Connaître ces associations rend l’expression plus naturelle et plus précise que la traduction mot à mot.'],
    questions: [
      advancedChoice('Quelle association est idiomatique ?', ['formuler une hypothèse', 'fabriquer une hypothèse', 'prononcer une hypothèse'], 'formuler une hypothèse', 'On formule une hypothèse dans un raisonnement.'),
      advancedText('Complétez : Cette divulgation pourrait porter ___ à sa réputation.', 'atteinte', 'L’expression figée est « porter atteinte à ».'),
      advancedChoice('Quel verbe complète naturellement « ___ une décision » ?', ['prendre', 'faire', 'donner'], 'prendre', 'La collocation usuelle est « prendre une décision ».'),
      advancedText('Complétez : L’expérience joue un rôle ___ dans cette analyse.', 'déterminant', 'Le rôle peut être déterminant, c’est-à-dire décisif.'),
    ],
  },
  {
    id: 'idiomes-et-registre',
    title: 'C2 · Employer les expressions idiomatiques à bon escient',
    goal: 'Comprendre le sens figuré et adapter une expression à la situation.',
    explanation: ['Une expression idiomatique a un sens conventionnel qui ne se déduit pas toujours mot à mot.', 'Son registre et son contexte d’emploi comptent : une expression familière n’est pas forcément adaptée à un rapport officiel.'],
    questions: [
      advancedChoice('« Mettre la charrue avant les bœufs » signifie…', ['faire les choses dans le mauvais ordre.', 'travailler très lentement.', 'changer d’avis sans raison.'], 'faire les choses dans le mauvais ordre.', 'L’expression critique une inversion de l’ordre logique des étapes.'),
      advancedText('Quand une équipe abandonne une tâche difficile, elle peut « jeter l’___ ».', 'éponge', 'Jeter l’éponge signifie renoncer.'),
      advancedChoice('Dans un rapport officiel, comment employer une expression familière ?', ['La remplacer généralement par une formulation neutre.', 'L’accumuler pour rendre le texte plus soutenu.', 'L’utiliser sans tenir compte du destinataire.'], 'La remplacer généralement par une formulation neutre.', 'Le registre doit correspondre au destinataire et au genre du texte.'),
      advancedChoice('« Cette explication tient la route » signifie qu’elle…', ['paraît cohérente et défendable.', 'est littéralement un véhicule.', 'doit être abandonnée immédiatement.'], 'paraît cohérente et défendable.', 'Tenir la route signifie résister à l’examen ou paraître valable.'),
    ],
  },
  {
    id: 'lecture-critique',
    title: 'C2 · Évaluer une source et son point de vue',
    goal: 'Séparer faits, interprétations, preuves et choix éditoriaux.',
    explanation: ['Une lecture critique examine l’auteur, la date, la méthode, les sources et les intérêts possibles.', 'Les modalisateurs comme « probablement » signalent un degré de certitude ; ils ne remplacent pas les preuves.'],
    questions: [
      advancedChoice('Quel geste constitue une vérification robuste ?', ['Comparer les affirmations importantes à des sources indépendantes.', 'Se fier uniquement au titre.', 'Confondre popularité et exactitude.'], 'Comparer les affirmations importantes à des sources indépendantes.', 'La confrontation de sources indépendantes aide à vérifier les faits.'),
      advancedText('Un fait vérifiable doit être distingué d’un ___ ou d’une interprétation.', 'jugement', 'Un jugement exprime une évaluation, qui n’est pas équivalente à un fait.'),
      advancedChoice('Dans « cette mesure pourrait réduire les coûts », pourrait indique…', ['une possibilité, non une certitude établie.', 'une preuve définitive.', 'un ordre adressé au lecteur.'], 'une possibilité, non une certitude établie.', 'Le conditionnel modal présente une hypothèse ou une possibilité.'),
      advancedChoice('Pourquoi vérifier la date d’une source ?', ['Parce que les données et le contexte peuvent avoir changé.', 'Parce qu’une source ancienne est toujours fausse.', 'Parce que la date remplace l’analyse du contenu.'], 'Parce que les données et le contexte peuvent avoir changé.', 'La date permet de juger l’actualité et le contexte des informations.'),
    ],
  },
  {
    id: 'synthese-croisee',
    title: 'C2 · Construire une synthèse croisée',
    goal: 'Confronter plusieurs sources et produire une synthèse autonome.',
    explanation: ['Une synthèse croisée organise les sources autour d’idées communes plutôt que de résumer chaque document séparément.', 'Elle attribue correctement les points de vue, restitue les divergences et n’ajoute pas de conclusion qui ne soit pas étayée.'],
    questions: [
      advancedChoice('Quel plan convient à une synthèse croisée ?', ['Organiser les parties par enjeux communs aux sources.', 'Résumer intégralement le document A puis oublier B.', 'Classer les idées selon leur longueur.'], 'Organiser les parties par enjeux communs aux sources.', 'Le plan thématique fait dialoguer les sources.'),
      advancedText('Une synthèse fidèle doit attribuer clairement les idées à leurs ___ respectives.', 'sources', 'L’attribution permet de distinguer les points de vue.'),
      advancedChoice('Que faire lorsque les sources se contredisent ?', ['Présenter précisément leur divergence et les éléments qui l’expliquent.', 'Effacer l’une des positions.', 'Inventer un accord entre elles.'], 'Présenter précisément leur divergence et les éléments qui l’expliquent.', 'La synthèse rend compte des désaccords au lieu de les masquer.'),
      advancedChoice('Quelle phrase est la plus neutre dans une synthèse ?', ['Le premier rapport estime que le coût reste incertain.', 'Le premier rapport démontre une absurdité totale.', 'La seconde source a évidemment tort.'], 'Le premier rapport estime que le coût reste incertain.', 'La phrase attribue le point de vue et évite le jugement du rédacteur.'),
    ],
  },
  {
    id: 'negociation-complexe',
    title: 'C2 · Négocier une solution complexe',
    goal: 'Exprimer des conditions, des concessions et des options sans rigidifier l’échange.',
    explanation: ['Une négociation constructive distingue les intérêts des positions et recherche des options qui répondent aux contraintes des parties.', 'Le conditionnel et les formulations interrogatives permettent de proposer sans imposer.'],
    questions: [
      advancedChoice('Quelle formulation ouvre une négociation ?', ['Serait-il envisageable de répartir le déploiement en deux phases ?', 'Vous devez accepter cette solution.', 'Votre contrainte ne m’intéresse pas.'], 'Serait-il envisageable de répartir le déploiement en deux phases ?', 'La question au conditionnel propose une option sans l’imposer.'),
      advancedText('Complétez : Nous pourrions accepter ce calendrier, à ___ que les ressources soient confirmées.', 'condition', '« À condition que » introduit une condition et appelle le subjonctif.'),
      advancedChoice('Une concession utile consiste à…', ['céder sur un point secondaire en protégeant un intérêt essentiel.', 'abandonner tout objectif sans discussion.', 'répéter la même exigence plus fort.'], 'céder sur un point secondaire en protégeant un intérêt essentiel.', 'La concession porte sur un élément négociable en tenant compte des priorités.'),
      advancedText('Complétez : Si les deux parties validaient l’essai, nous ___ ensuite généraliser la solution.', 'pourrions', 'Dans une hypothèse introduite par si + imparfait, le conditionnel exprime la conséquence.'),
    ],
  },
  {
    id: 'nuance-et-precision',
    title: 'C2 · Affiner la nuance et la portée',
    goal: 'Exprimer une réserve, une gradation ou une restriction sans généraliser à tort.',
    explanation: ['Des marqueurs comme « dans une certaine mesure », « à tout le moins » et « voire » ajustent la portée d’une affirmation.', 'Une formulation précise indique les conditions et les limites d’un constat.'],
    questions: [
      advancedChoice('Quelle formulation limite explicitement la portée d’un constat ?', ['Dans les cas observés, cette tendance paraît stable.', 'Cette tendance est toujours vraie partout.', 'Aucune limite ne doit être mentionnée.'], 'Dans les cas observés, cette tendance paraît stable.', 'La phrase précise le domaine d’observation et atténue la généralisation.'),
      advancedText('Complétez : Le dispositif pourrait, ___ dans certaines situations, réduire les délais.', 'du moins', 'Du moins introduit une restriction ou une précision minimale.'),
      advancedChoice('Dans « une amélioration notable, voire décisive », voire signifie ici…', ['et même, éventuellement à un degré supérieur.', 'c’est-à-dire jamais.', 'en raison de.'], 'et même, éventuellement à un degré supérieur.', 'Voire ajoute une possibilité plus forte.'),
      advancedText('Remplacez « tout le monde » par une formulation prudente : ___ des participants ont signalé cette difficulté.', 'Plusieurs', 'Plusieurs évite la généralisation non démontrée.'),
    ],
  },
  {
    id: 'expose-et-prosodie',
    title: 'C2 · Rendre un exposé oral intelligible',
    goal: 'Structurer la prise de parole et utiliser la prosodie pour guider l’auditoire.',
    explanation: ['Les pauses, l’accentuation et le débit mettent en relief la structure du discours.', 'Une prosodie efficace soutient le sens ; elle ne remplace ni une progression claire ni des transitions explicites.'],
    questions: [
      advancedChoice('À quoi sert une pause avant une conclusion importante ?', ['À signaler une transition et laisser le temps de traiter l’idée.', 'À remplacer l’argumentation.', 'À accélérer nécessairement le débit.'], 'À signaler une transition et laisser le temps de traiter l’idée.', 'Une pause bien placée peut marquer la structure et faciliter la compréhension.'),
      advancedText('Dans un exposé, un débit trop ___ rend le suivi difficile.', 'rapide', 'Un débit trop rapide nuit au traitement de l’information.'),
      advancedChoice('Quel signal aide l’auditoire à suivre un changement de partie ?', ['Un connecteur oral et une brève annonce de la transition.', 'Une nouvelle idée sans aucun repère.', 'Une baisse de volume systématique.'], 'Un connecteur oral et une brève annonce de la transition.', 'La transition explicite rend la progression plus facile à suivre.'),
      advancedChoice('Pourquoi varier l’intonation ?', ['Pour hiérarchiser les idées et éviter une parole monotone.', 'Pour rendre toutes les affirmations incertaines.', 'Pour supprimer les pauses.'], 'Pour hiérarchiser les idées et éviter une parole monotone.', 'L’intonation peut signaler les éléments importants et la structure.'),
    ],
  },
  {
    id: 'ambiguites-syntaxiques',
    title: 'C2 · Lever les ambiguïtés syntaxiques',
    goal: 'Repérer les rattachements ambigus et reformuler pour préciser le sens.',
    explanation: ['Une phrase peut admettre plusieurs analyses : « J’ai vu l’homme avec un télescope » ne précise pas qui utilise le télescope.', 'Pour lever l’ambiguïté, rapprochez le complément du mot qu’il précise ou reformulez explicitement le référent.'],
    questions: [
      advancedChoice('Dans « J’ai vu l’homme avec un télescope », qui possède le télescope ?', ['La phrase ne le précise pas.', 'L’homme, nécessairement.', 'La personne qui parle, nécessairement.'], 'La phrase ne le précise pas.', 'Le complément peut se rattacher à voir ou à homme : la phrase est ambiguë.'),
      advancedText('Reformulez pour dire clairement que l’observateur utilise un télescope : ___, j’ai observé l’homme.', 'À l’aide d’un télescope', 'Le complément placé en tête se rattache clairement à l’action d’observer.'),
      advancedChoice('Quelle stratégie aide à résoudre une reprise ambiguë ?', ['Répéter le nom du référent nécessaire.', 'Ajouter un pronom sans antécédent clair.', 'Supprimer le contexte.'], 'Répéter le nom du référent nécessaire.', 'Nommer le référent évite que le lecteur hésite entre plusieurs antécédents.'),
      advancedText('Pour éviter une ambiguïté, identifiez explicitement le ___ du pronom.', 'référent', 'Le référent est l’élément auquel renvoie le pronom.'),
    ],
  },
  {
    id: 'relecture-editoriale',
    title: 'C2 · Réviser un texte avec méthode',
    goal: 'Repérer les problèmes de cohérence, de référence et de correction grammaticale.',
    explanation: ['La révision gagne à se faire en plusieurs passes : argumentation, organisation, cohésion, puis grammaire et orthographe.', 'La relecture à voix haute aide à repérer certaines lourdeurs, mais ne remplace pas la vérification des accords et des références.'],
    questions: [
      advancedChoice('Quelle méthode de révision est la plus efficace ?', ['Vérifier d’abord la structure et le sens, puis la langue.', 'Corriger les virgules avant de vérifier la thèse.', 'Relire une seule fois en cherchant tout à la fois.'], 'Vérifier d’abord la structure et le sens, puis la langue.', 'Une révision par passes traite d’abord les problèmes globaux, puis les détails.'),
      advancedText('Accordez : Les propositions que nous avons ___ (retenir).', 'retenues', 'Le complément direct que, placé avant, reprend propositions : le participe s’accorde au féminin pluriel.'),
      advancedChoice('Quelle question aide à repérer une reprise ambiguë ?', ['À quel nom précis renvoie chaque pronom ?', 'Combien de mots contient le paragraphe ?', 'Le texte utilise-t-il assez de points d’exclamation ?'], 'À quel nom précis renvoie chaque pronom ?', 'Vérifier le référent des pronoms révèle les ambiguïtés de cohésion.'),
      advancedText('Corrigez l’accord : Les informations qu’elle a ___ (transmettre) sont exactes.', 'transmises', 'Le complément direct informations précède le participe passé avec avoir.'),
    ],
  },
];

const c1FinalTest = [
  advancedChoice('Après « bien que », on emploie généralement…', ['le subjonctif.', 'le futur antérieur uniquement.', 'l’infinitif sans sujet.'], 'le subjonctif.', 'Bien que est suivi du subjonctif.'),
  advancedText('« Il se peut que » est suivi du subjonctif : Il se peut qu’elle ___ raison.', 'ait', 'Avoir au subjonctif présent donne « qu’elle ait ».'),
  advancedChoice('Quel connecteur introduit une conséquence ?', ['si bien que', 'quoique', 'tandis que'], 'si bien que', 'Si bien que introduit une conséquence.'),
  advancedText('Au discours indirect au passé, « je partirai demain » devient « il a dit qu’il ___ le lendemain ».', 'partirait', 'Le futur devient conditionnel après un verbe introducteur au passé.'),
  advancedChoice('Quel élément doit apparaître dans une synthèse fidèle ?', ['Les convergences et divergences entre les sources.', 'Le jugement personnel non signalé.', 'Toutes les citations sans hiérarchie.'], 'Les convergences et divergences entre les sources.', 'La synthèse met les sources en relation et restitue leurs écarts.'),
  advancedText('Nominalisez « les ventes diminuent » : la ___ des ventes.', 'diminution', 'Diminution est le nom associé à diminuer.'),
  advancedChoice('Quelle demande est la plus diplomate ?', ['Pourrions-nous examiner une autre option ?', 'Votre option est absurde.', 'Changez tout immédiatement.'], 'Pourrions-nous examiner une autre option ?', 'Le conditionnel formule une proposition sans attaque.'),
  advancedText('Complétez : Je vous saurais ___ de confirmer la réception.', 'gré', 'La formule est « Je vous saurais gré de… ».'),
  advancedChoice('Une concession sert à…', ['reconnaître un élément avant de maintenir une réserve.', 'annoncer uniquement une cause.', 'remplacer la conclusion.'], 'reconnaître un élément avant de maintenir une réserve.', 'La concession admet un point tout en nuançant la thèse.'),
  advancedText('« Ce ___ nous surprend, c’est le délai » : sujet de surprend.', 'qui', 'Ce qui est sujet du verbe surprend.'),
];

const c2FinalTest = [
  advancedChoice('« Elle a cessé de protester » présuppose qu’elle…', ['protestait auparavant.', 'n’a jamais protesté.', 'a organisé la réunion.'], 'protestait auparavant.', 'Cesser de faire une action présuppose qu’elle avait lieu.'),
  advancedText('Dans « Même la directrice a accepté », « ___ » marque une attente déjouée.', 'même', 'Même signale le caractère inattendu du cas.'),
  advancedChoice('Quelle collocation est correcte ?', ['porter atteinte à un droit', 'faire atteinte à un droit', 'prononcer atteinte à un droit'], 'porter atteinte à un droit', 'La collocation consacrée est « porter atteinte à ».'),
  advancedText('« Mettre la charrue avant les ___ » signifie inverser l’ordre des étapes.', 'bœufs', 'L’expression complète est « mettre la charrue avant les bœufs ».'),
  advancedChoice('Une lecture critique d’une source commence notamment par vérifier…', ['son auteur, sa date et ses éléments de preuve.', 'son nombre de paragraphes uniquement.', 'si son titre est accrocheur.'], 'son auteur, sa date et ses éléments de preuve.', 'Ces éléments aident à évaluer le contexte et la fiabilité.'),
  advancedText('À « condition » que est suivi du ___ : Il faut valider le calendrier.', 'subjonctif', 'À condition que est suivi du subjonctif.'),
  advancedChoice('« C’est cette option ___ nous avons retenue » :', ['que', 'qui', 'dont'], 'que', 'Que reprend le complément direct du verbe retenir.'),
  advancedText('Accordez : Les décisions qu’ils ont ___ (prendre).', 'prises', 'Le complément direct décisions précède le participe passé avec avoir.'),
  advancedChoice('Une synthèse croisée doit…', ['organiser les idées par enjeux communs aux sources.', 'résumer chaque document séparément sans les comparer.', 'ajouter des conclusions non étayées.'], 'organiser les idées par enjeux communs aux sources.', 'La synthèse croisée fait dialoguer les documents.'),
  advancedText('Une affirmation prudente peut être marquée par « ___ », plutôt que présentée comme certaine.', 'probablement', 'Probablement indique un degré de probabilité plutôt qu’une certitude.'),
];

window.eduardingoCourses.push(
  {
    bookId: 'c1-atelier',
    name: 'Atelier de français · C1',
    level: 'C1',
    category: 'Francés profesional',
    description: 'Parcours original de maîtrise avancée : argumentation, écriture professionnelle, synthèse et interaction. Ces leçons ont été créées pour l’application et ne sont pas adaptées d’un manuel.',
    lessons: c1Lessons,
    finalTest: c1FinalTest,
  },
  {
    bookId: 'c2-atelier',
    name: 'Atelier de français · C2',
    level: 'C2',
    category: 'Francés profesional',
    description: 'Parcours original pour affiner l’interprétation, la précision lexicale, la négociation et la révision éditoriale. Ces leçons ont été créées pour l’application et ne sont pas adaptées d’un manuel.',
    lessons: c2Lessons,
    finalTest: c2FinalTest,
  },
);
