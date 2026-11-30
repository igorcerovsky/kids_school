// Kubi Kids School - Mati 5.2 Simple Present Trainer
// Topics: positive (-s/-es), negation (don't/doesn't), questions (Do/Does), emphatic (do/does)

const SIMPLE_PRESENT_DATA = [
  {
    "id": "sp_01",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "He ___ climbing.",
    "sentence_de": "Er mag Klettern.",
    "blank_word": "likes",
    "options": [
      "likes",
      "like",
      "do like",
      "is like"
    ],
    "rule_tip": "he, she, it – das -s muss mit! Bei 'he' wird 'like' zu 'likes'."
  },
  {
    "id": "sp_02",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "They ___ climbing.",
    "sentence_de": "Sie mögen Klettern.",
    "blank_word": "like",
    "options": [
      "like",
      "likes",
      "is like",
      "liking"
    ],
    "rule_tip": "Bei 'I, you, we, they' bleibt das Verb in der Grundform (ohne -s): 'They like'."
  },
  {
    "id": "sp_03",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "She ___ swimming in the lake.",
    "sentence_de": "Sie liebt es, im See zu schwimmen.",
    "blank_word": "loves",
    "options": [
      "loves",
      "love",
      "loving",
      "is love"
    ],
    "rule_tip": "he, she, it – das -s muss mit! 'She' braucht 'loves'."
  },
  {
    "id": "sp_04",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "I ___ playing football with my friends.",
    "sentence_de": "Ich mag es, mit meinen Freunden Fußball zu spielen.",
    "blank_word": "like",
    "options": [
      "like",
      "likes",
      "am like",
      "does like"
    ],
    "rule_tip": "Bei 'I' kommt KEIN -s ans Verb: 'I like'."
  },
  {
    "id": "sp_05",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "Tom ___ football every Saturday.",
    "sentence_de": "Tom spielt jeden Samstag Fußball.",
    "blank_word": "plays",
    "options": [
      "plays",
      "play",
      "playing",
      "is play"
    ],
    "rule_tip": "Tom ist ein Junge (= he). Also: 'Tom plays'."
  },
  {
    "id": "sp_06",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "We ___ to music in the afternoon.",
    "sentence_de": "Wir hören am Nachmittag Musik.",
    "blank_word": "listen",
    "options": [
      "listen",
      "listens",
      "listening",
      "are listen"
    ],
    "rule_tip": "Bei 'we' (wir) bleibt das Verb in der Grundform: 'We listen'."
  },
  {
    "id": "sp_07",
    "topic": "positive",
    "topic_label": "Aussagesatz (-es)",
    "sentence": "Lisa ___ TV after school.",
    "sentence_de": "Lisa schaut nach der Schule fern.",
    "blank_word": "watches",
    "options": [
      "watches",
      "watch",
      "watchs",
      "watching"
    ],
    "rule_tip": "Nach Zischlauten (-ch, -sh, -s, -x) hängen wir bei he/she/it '-es' an: 'watches'!"
  },
  {
    "id": "sp_08",
    "topic": "positive",
    "topic_label": "Aussagesatz (-es)",
    "sentence": "He ___ to school by bike.",
    "sentence_de": "Er fährt mit dem Fahrrad zur Schule.",
    "blank_word": "goes",
    "options": [
      "goes",
      "go",
      "gos",
      "going"
    ],
    "rule_tip": "Ausnahme bei 'go': Bei he/she/it hängen wir '-es' an ➔ 'he goes'."
  },
  {
    "id": "sp_09",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "My friends ___ to the park after school.",
    "sentence_de": "Meine Freunde gehen nach der Schule in den Park.",
    "blank_word": "go",
    "options": [
      "go",
      "goes",
      "going",
      "are go"
    ],
    "rule_tip": "'My friends' sind mehrere Personen (= they) ➔ Grundform ohne -s: 'go'."
  },
  {
    "id": "sp_10",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "My dog ___ eating cheese.",
    "sentence_de": "Mein Hund liebt es, Käse zu fressen.",
    "blank_word": "loves",
    "options": [
      "loves",
      "love",
      "loving",
      "does love"
    ],
    "rule_tip": "'My dog' ist Einzahl (= it/he) ➔ das -s muss mit: 'loves'."
  },
  {
    "id": "sp_11",
    "topic": "positive",
    "topic_label": "Aussagesatz (-es)",
    "sentence": "Emma ___ her homework in her room.",
    "sentence_de": "Emma macht ihre Hausaufgaben in ihrem Zimmer.",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "dos",
      "doing"
    ],
    "rule_tip": "Bei he/she/it wird 'do' zu 'does': 'Emma does her homework'."
  },
  {
    "id": "sp_12",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "You ___ very fast!",
    "sentence_de": "Du rennst sehr schnell!",
    "blank_word": "run",
    "options": [
      "run",
      "runs",
      "running",
      "are run"
    ],
    "rule_tip": "Bei 'you' kommt kein -s ans Verb: 'You run'."
  },
  {
    "id": "sp_13",
    "topic": "positive",
    "topic_label": "Aussagesatz (has)",
    "sentence": "Ben ___ a cool mountain bike.",
    "sentence_de": "Ben hat ein cooles Mountainbike.",
    "blank_word": "has",
    "options": [
      "has",
      "have",
      "haves",
      "is have"
    ],
    "rule_tip": "Wichtige Ausnahme! 'have' wird bei he/she/it zu 'has' (nicht 'haves')."
  },
  {
    "id": "sp_14",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "They ___ two cats and a hamster.",
    "sentence_de": "Sie haben zwei Katzen und einen Hamster.",
    "blank_word": "have",
    "options": [
      "have",
      "has",
      "haves",
      "are have"
    ],
    "rule_tip": "Bei 'I, you, we, they' benutzen wir 'have': 'They have'."
  },
  {
    "id": "sp_15",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "My dad ___ pizza every Friday.",
    "sentence_de": "Mein Papa kocht jeden Freitag Pizza.",
    "blank_word": "cooks",
    "options": [
      "cooks",
      "cook",
      "cooking",
      "is cook"
    ],
    "rule_tip": "'My dad' = he ➔ he, she, it, das -s muss mit: 'cooks'."
  },
  {
    "id": "sp_16",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "My sister ___ riding horses.",
    "sentence_de": "Meine Schwester reitet gerne auf Pferden.",
    "blank_word": "likes",
    "options": [
      "likes",
      "like",
      "liking",
      "is like"
    ],
    "rule_tip": "'My sister' = she ➔ 'likes'."
  },
  {
    "id": "sp_17",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "Max and Mia ___ comics in bed.",
    "sentence_de": "Max und Mia lesen Comics im Bett.",
    "blank_word": "read",
    "options": [
      "read",
      "reads",
      "reading",
      "are read"
    ],
    "rule_tip": "'Max and Mia' sind zwei Personen (= they) ➔ kein -s: 'read'."
  },
  {
    "id": "sp_18",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "He ___ English and German.",
    "sentence_de": "Er spricht Englisch und Deutsch.",
    "blank_word": "speaks",
    "options": [
      "speaks",
      "speak",
      "speaking",
      "is speak"
    ],
    "rule_tip": "Bei 'he' hängen wir ein -s an: 'He speaks'."
  },
  {
    "id": "sp_19",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "Anna ___ in Munich.",
    "sentence_de": "Anna wohnt in München.",
    "blank_word": "lives",
    "options": [
      "lives",
      "live",
      "living",
      "is live"
    ],
    "rule_tip": "'Anna' = she ➔ 'lives'."
  },
  {
    "id": "sp_20",
    "topic": "positive",
    "topic_label": "Aussagesatz",
    "sentence": "We ___ dancing and singing.",
    "sentence_de": "Wir lieben Tanzen und Singen.",
    "blank_word": "love",
    "options": [
      "love",
      "loves",
      "loving",
      "are love"
    ],
    "rule_tip": "Bei 'we' (wir) bleibt das Verb ohne -s: 'We love'."
  },
  {
    "id": "sp_21",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "She ___ great pictures of animals.",
    "sentence_de": "Sie zeichnet tolle Bilder von Tieren.",
    "blank_word": "draws",
    "options": [
      "draws",
      "draw",
      "drawing",
      "is draw"
    ],
    "rule_tip": "Bei 'she' muss das -s mit: 'She draws'."
  },
  {
    "id": "sp_22",
    "topic": "positive",
    "topic_label": "Aussagesatz (-s)",
    "sentence": "The cat ___ on my bed all day.",
    "sentence_de": "Die Katze schläft den ganzen Tag auf meinem Bett.",
    "blank_word": "sleeps",
    "options": [
      "sleeps",
      "sleep",
      "sleeping",
      "is sleep"
    ],
    "rule_tip": "'The cat' = it ➔ das -s muss mit: 'sleeps'."
  },
  {
    "id": "sp_23",
    "topic": "negation",
    "topic_label": "Verneinung (doesn't)",
    "sentence": "He ___ like climbing.",
    "sentence_de": "Er mag Klettern nicht.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "not"
    ],
    "rule_tip": "Verneinung bei he/she/it immer mit 'doesn't' (= does not)."
  },
  {
    "id": "sp_24",
    "topic": "negation",
    "topic_label": "Verneinung (don't)",
    "sentence": "They ___ like climbing.",
    "sentence_de": "Sie mögen Klettern nicht.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "aren't",
      "not"
    ],
    "rule_tip": "Verneinung bei I/you/we/they immer mit 'don't' (= do not)."
  },
  {
    "id": "sp_25",
    "topic": "negation",
    "topic_label": "Verneinung (kein doppeltes -s!)",
    "sentence": "He doesn't ___ climbing.",
    "sentence_de": "Er mag Klettern nicht.",
    "blank_word": "like",
    "options": [
      "like",
      "likes",
      "liking",
      "to like"
    ],
    "rule_tip": "Achtung Falle! 'doesn't' hat das -s schon geklaut – danach kommt IMMER die Grundform 'like' (ohne -s)!"
  },
  {
    "id": "sp_26",
    "topic": "negation",
    "topic_label": "Verneinung (don't)",
    "sentence": "I ___ eat spinach.",
    "sentence_de": "Ich esse keinen Spinat.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "am not",
      "not"
    ],
    "rule_tip": "Bei 'I' verneinen wir Verben mit 'don't': 'I don't eat'."
  },
  {
    "id": "sp_27",
    "topic": "negation",
    "topic_label": "Verneinung (doesn't)",
    "sentence": "She ___ play computer games.",
    "sentence_de": "Sie spielt keine Computerspiele.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "not"
    ],
    "rule_tip": "Bei 'she' brauchen wir 'doesn't': 'She doesn't play'."
  },
  {
    "id": "sp_28",
    "topic": "negation",
    "topic_label": "Verneinung (kein doppeltes -s!)",
    "sentence": "Tom doesn't ___ football on Sunday.",
    "sentence_de": "Tom spielt am Sonntag keinen Fußball.",
    "blank_word": "play",
    "options": [
      "play",
      "plays",
      "playing",
      "to play"
    ],
    "rule_tip": "Nach 'doesn't' steht das Verb immer in der Grundform (ohne -s): 'doesn't play'!"
  },
  {
    "id": "sp_29",
    "topic": "negation",
    "topic_label": "Verneinung (don't)",
    "sentence": "We ___ go to school on Saturday.",
    "sentence_de": "Wir gehen am Samstag nicht zur Schule.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "aren't",
      "not"
    ],
    "rule_tip": "Bei 'we' (wir) benutzen wir 'don't': 'We don't go'."
  },
  {
    "id": "sp_30",
    "topic": "negation",
    "topic_label": "Verneinung (doesn't)",
    "sentence": "My cat ___ like water.",
    "sentence_de": "Meine Katze mag kein Wasser.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "aren't"
    ],
    "rule_tip": "'My cat' = it (Einzahl) ➔ 'doesn't'."
  },
  {
    "id": "sp_31",
    "topic": "negation",
    "topic_label": "Verneinung (kein doppeltes -s!)",
    "sentence": "Lisa doesn't ___ TV in the morning.",
    "sentence_de": "Lisa schaut morgens kein Fernsehen.",
    "blank_word": "watch",
    "options": [
      "watch",
      "watches",
      "watching",
      "watchs"
    ],
    "rule_tip": "Nach 'doesn't' fällt das -es weg ➔ Grundform 'watch'!"
  },
  {
    "id": "sp_32",
    "topic": "negation",
    "topic_label": "Verneinung (don't)",
    "sentence": "You ___ live in London.",
    "sentence_de": "Du wohnst nicht in London.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "aren't",
      "not"
    ],
    "rule_tip": "Bei 'you' verneinen wir mit 'don't'."
  },
  {
    "id": "sp_33",
    "topic": "negation",
    "topic_label": "Verneinung (doesn't)",
    "sentence": "Ben ___ have a sister.",
    "sentence_de": "Ben hat keine Schwester.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "hasn't"
    ],
    "rule_tip": "Bei 'Ben' (= he) benutzen wir 'doesn't have'."
  },
  {
    "id": "sp_34",
    "topic": "negation",
    "topic_label": "Verneinung (kein doppeltes -s!)",
    "sentence": "He doesn't ___ a dog.",
    "sentence_de": "Er hat keinen Hund.",
    "blank_word": "have",
    "options": [
      "have",
      "has",
      "having",
      "haves"
    ],
    "rule_tip": "Nach 'doesn't' steht IMMER die Grundform 'have' (nicht 'has')!"
  },
  {
    "id": "sp_35",
    "topic": "negation",
    "topic_label": "Verneinung (don't)",
    "sentence": "Max and Mia ___ like spiders.",
    "sentence_de": "Max und Mia mögen keine Spinnen.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "aren't",
      "isn't"
    ],
    "rule_tip": "'Max and Mia' sind zwei Personen (= they) ➔ 'don't'."
  },
  {
    "id": "sp_36",
    "topic": "negation",
    "topic_label": "Verneinung (doesn't)",
    "sentence": "My brother ___ like dancing.",
    "sentence_de": "Mein Bruder tanzt nicht gerne.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "not"
    ],
    "rule_tip": "'My brother' = he ➔ 'doesn't'."
  },
  {
    "id": "sp_37",
    "topic": "negation",
    "topic_label": "Verneinung (kein doppeltes -s!)",
    "sentence": "She doesn't ___ to bed early on Friday.",
    "sentence_de": "Sie geht am Freitag nicht früh ins Bett.",
    "blank_word": "go",
    "options": [
      "go",
      "goes",
      "going",
      "to go"
    ],
    "rule_tip": "Nach 'doesn't' bleibt 'go' in der Grundform (nicht 'goes')!"
  },
  {
    "id": "sp_38",
    "topic": "negation",
    "topic_label": "Verneinung (Vollform)",
    "sentence": "I ___ like getting up early.",
    "sentence_de": "Ich stehe nicht gerne früh auf.",
    "blank_word": "do not",
    "options": [
      "do not",
      "does not",
      "am not",
      "not do"
    ],
    "rule_tip": "Die Langform von 'don't' ist 'do not' (für I, you, we, they)."
  },
  {
    "id": "sp_39",
    "topic": "negation",
    "topic_label": "Verneinung (Vollform)",
    "sentence": "He ___ speak French.",
    "sentence_de": "Er spricht kein Französisch.",
    "blank_word": "does not",
    "options": [
      "does not",
      "do not",
      "is not",
      "not does"
    ],
    "rule_tip": "Die Langform von 'doesn't' ist 'does not' (für he, she, it)."
  },
  {
    "id": "sp_40",
    "topic": "negation",
    "topic_label": "Verneinung (don't)",
    "sentence": "They ___ drink coffee.",
    "sentence_de": "Sie trinken keinen Kaffee.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "aren't",
      "isn't"
    ],
    "rule_tip": "Bei 'they' verneinen wir mit 'don't'."
  },
  {
    "id": "sp_41",
    "topic": "negation",
    "topic_label": "Verneinung (doesn't)",
    "sentence": "It ___ rain a lot in the desert.",
    "sentence_de": "In der Wüste regnet es nicht viel.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "not"
    ],
    "rule_tip": "Bei 'it' benutzen wir 'doesn't'."
  },
  {
    "id": "sp_42",
    "topic": "negation",
    "topic_label": "Verneinung (kein doppeltes -s!)",
    "sentence": "My dad doesn't ___ meat.",
    "sentence_de": "Mein Papa isst kein Fleisch.",
    "blank_word": "eat",
    "options": [
      "eat",
      "eats",
      "eating",
      "to eat"
    ],
    "rule_tip": "Nach 'doesn't' kein -s ans Verb: 'doesn't eat'."
  },
  {
    "id": "sp_43",
    "topic": "negation",
    "topic_label": "Verneinung (don't)",
    "sentence": "My parents ___ play video games.",
    "sentence_de": "Meine Eltern spielen keine Videospiele.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "aren't",
      "isn't"
    ],
    "rule_tip": "'My parents' = Mehrzahl (they) ➔ 'don't'."
  },
  {
    "id": "sp_44",
    "topic": "negation",
    "topic_label": "Verneinung (doesn't)",
    "sentence": "The bus ___ stop here.",
    "sentence_de": "Der Bus hält hier nicht.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "aren't"
    ],
    "rule_tip": "'The bus' = it (Einzahl) ➔ 'doesn't'."
  },
  {
    "id": "sp_45",
    "topic": "questions",
    "topic_label": "Frage (Does)",
    "sentence": "___ he like climbing?",
    "sentence_de": "Mag er Klettern?",
    "blank_word": "Does",
    "options": [
      "Does",
      "Do",
      "Is",
      "Are"
    ],
    "rule_tip": "Fragen im Simple Present bei he/she/it beginnen mit 'Does'!"
  },
  {
    "id": "sp_46",
    "topic": "questions",
    "topic_label": "Frage (Do)",
    "sentence": "___ they like climbing?",
    "sentence_de": "Mögen sie Klettern?",
    "blank_word": "Do",
    "options": [
      "Do",
      "Does",
      "Are",
      "Is"
    ],
    "rule_tip": "Fragen bei I/you/we/they beginnen mit 'Do'!"
  },
  {
    "id": "sp_47",
    "topic": "questions",
    "topic_label": "Frage (Do)",
    "sentence": "___ you play football?",
    "sentence_de": "Spielst du Fußball?",
    "blank_word": "Do",
    "options": [
      "Do",
      "Does",
      "Are",
      "Is"
    ],
    "rule_tip": "Bei 'you' fragen wir mit 'Do you ...?'."
  },
  {
    "id": "sp_48",
    "topic": "questions",
    "topic_label": "Frage (Does)",
    "sentence": "___ she live in Berlin?",
    "sentence_de": "Wohnt sie in Berlin?",
    "blank_word": "Does",
    "options": [
      "Does",
      "Do",
      "Is",
      "Are"
    ],
    "rule_tip": "Bei 'she' fragen wir mit 'Does she ...?'."
  },
  {
    "id": "sp_49",
    "topic": "questions",
    "topic_label": "Frage (kein doppeltes -s!)",
    "sentence": "Does he ___ climbing?",
    "sentence_de": "Mag er Klettern?",
    "blank_word": "like",
    "options": [
      "like",
      "likes",
      "liking",
      "to like"
    ],
    "rule_tip": "'Does' hat das -s schon geklaut! In der Frage bleibt das Verb in der Grundform: 'Does he like...?'"
  },
  {
    "id": "sp_50",
    "topic": "questions",
    "topic_label": "Kurzantwort (does)",
    "sentence": "Does Tom like climbing? – Yes, he ___.",
    "sentence_de": "Mag Tom Klettern? – Ja, das tut er.",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "likes"
    ],
    "rule_tip": "Frage mit 'Does' ➔ positive Kurzantwort mit 'does': 'Yes, he does.'"
  },
  {
    "id": "sp_51",
    "topic": "questions",
    "topic_label": "Kurzantwort (doesn't)",
    "sentence": "Does Lisa like spiders? – No, she ___.",
    "sentence_de": "Mag Lisa Spinnen? – Nein, tut sie nicht.",
    "blank_word": "doesn't",
    "options": [
      "doesn't",
      "don't",
      "isn't",
      "not"
    ],
    "rule_tip": "Frage mit 'Does' ➔ negative Kurzantwort mit 'doesn't': 'No, she doesn't.'"
  },
  {
    "id": "sp_52",
    "topic": "questions",
    "topic_label": "Kurzantwort (do)",
    "sentence": "Do they like swimming? – Yes, they ___.",
    "sentence_de": "Mögen sie Schwimmen? – Ja, das tun sie.",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "are",
      "like"
    ],
    "rule_tip": "Frage mit 'Do' ➔ positive Kurzantwort mit 'do': 'Yes, they do.'"
  },
  {
    "id": "sp_53",
    "topic": "questions",
    "topic_label": "Kurzantwort (don't)",
    "sentence": "Do you like spinach? – No, I ___.",
    "sentence_de": "Magst du Spinat? – Nein, mag ich nicht.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "am not",
      "not"
    ],
    "rule_tip": "Frage mit 'Do you...?' ➔ negative Kurzantwort: 'No, I don't.'"
  },
  {
    "id": "sp_54",
    "topic": "questions",
    "topic_label": "Frage (Does)",
    "sentence": "___ your dog like bananas?",
    "sentence_de": "Mag dein Hund Bananen?",
    "blank_word": "Does",
    "options": [
      "Does",
      "Do",
      "Is",
      "Are"
    ],
    "rule_tip": "'Your dog' = it (Einzahl) ➔ 'Does your dog...?'"
  },
  {
    "id": "sp_55",
    "topic": "questions",
    "topic_label": "Frage (Do)",
    "sentence": "___ your friends play tennis?",
    "sentence_de": "Spielen deine Freunde Tennis?",
    "blank_word": "Do",
    "options": [
      "Do",
      "Does",
      "Are",
      "Is"
    ],
    "rule_tip": "'Your friends' = Mehrzahl (they) ➔ 'Do your friends...?'"
  },
  {
    "id": "sp_56",
    "topic": "questions",
    "topic_label": "Frage (kein doppeltes -s!)",
    "sentence": "Does Anna ___ the guitar?",
    "sentence_de": "Spielt Anna Gitarre?",
    "blank_word": "play",
    "options": [
      "play",
      "plays",
      "playing",
      "to play"
    ],
    "rule_tip": "Nach 'Does' steht immer die Grundform ohne -s: 'Does Anna play...?'"
  },
  {
    "id": "sp_57",
    "topic": "questions",
    "topic_label": "Frage mit Fragewort",
    "sentence": "Where ___ he live?",
    "sentence_de": "Wo wohnt er?",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "are"
    ],
    "rule_tip": "Auch nach Fragewörtern (Where, What, When...) brauchen wir bei he/she/it 'does': 'Where does he live?'"
  },
  {
    "id": "sp_58",
    "topic": "questions",
    "topic_label": "Frage mit Fragewort",
    "sentence": "What ___ you do after school?",
    "sentence_de": "Was machst du nach der Schule?",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "are",
      "is"
    ],
    "rule_tip": "Bei 'you' nach einem Fragewort: 'What do you do...?'"
  },
  {
    "id": "sp_59",
    "topic": "questions",
    "topic_label": "Frage (kein doppeltes -s!)",
    "sentence": "Does Ben ___ a pet?",
    "sentence_de": "Hat Ben ein Haustier?",
    "blank_word": "have",
    "options": [
      "have",
      "has",
      "having",
      "haves"
    ],
    "rule_tip": "Nach 'Does' immer die Grundform 'have' (nicht 'has'): 'Does Ben have...?'"
  },
  {
    "id": "sp_60",
    "topic": "questions",
    "topic_label": "Frage mit Fragewort",
    "sentence": "When ___ the lesson start?",
    "sentence_de": "Wann beginnt die Unterrichtsstunde?",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "are"
    ],
    "rule_tip": "'The lesson' = it (Einzahl) ➔ 'When does the lesson start?'"
  },
  {
    "id": "sp_61",
    "topic": "questions",
    "topic_label": "Frage (Do)",
    "sentence": "___ we have English today?",
    "sentence_de": "Haben wir heute Englisch?",
    "blank_word": "Do",
    "options": [
      "Do",
      "Does",
      "Are",
      "Have"
    ],
    "rule_tip": "Bei 'we' fragen wir mit 'Do we have...?'"
  },
  {
    "id": "sp_62",
    "topic": "questions",
    "topic_label": "Kurzantwort (do)",
    "sentence": "Do you like music? – Yes, I ___.",
    "sentence_de": "Magst du Musik? – Ja, mag ich.",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "am",
      "like"
    ],
    "rule_tip": "Kurzantwort auf 'Do you...?' ➔ 'Yes, I do.'"
  },
  {
    "id": "sp_63",
    "topic": "questions",
    "topic_label": "Frage mit Fragewort",
    "sentence": "Why ___ she like climbing so much?",
    "sentence_de": "Warum mag sie Klettern so sehr?",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "are"
    ],
    "rule_tip": "Bei 'she' nach 'Why': 'Why does she like...?'"
  },
  {
    "id": "sp_64",
    "topic": "questions",
    "topic_label": "Kurzantwort (don't)",
    "sentence": "Do Max and Mia go by bus? – No, they ___.",
    "sentence_de": "Fahren Max und Mia mit dem Bus? – Nein, tun sie nicht.",
    "blank_word": "don't",
    "options": [
      "don't",
      "doesn't",
      "aren't",
      "not"
    ],
    "rule_tip": "Mehrzahl ('they') verneint ➔ 'No, they don't.'"
  },
  {
    "id": "sp_65",
    "topic": "emphatic",
    "topic_label": "Betonung (does = doch!)",
    "sentence": "\"He doesn't like climbing!\" – \"No, he ___ like climbing!\"",
    "sentence_de": "„Er mag Klettern nicht!“ – „Doch, er mag Klettern sehr wohl!“",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "likes"
    ],
    "rule_tip": "Für Betonung ('doch!'): bei he/she/it setzen wir 'does' vor die Grundform: 'he DOES like'!"
  },
  {
    "id": "sp_66",
    "topic": "emphatic",
    "topic_label": "Betonung (do = doch!)",
    "sentence": "\"They don't like climbing!\" – \"Yes, they ___ like climbing!\"",
    "sentence_de": "„Sie mögen Klettern nicht!“ – „Doch, sie mögen Klettern!“",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "are",
      "like"
    ],
    "rule_tip": "Für Betonung ('doch!'): bei I/you/we/they setzen wir 'do' vor das Verb: 'they DO like'!"
  },
  {
    "id": "sp_67",
    "topic": "emphatic",
    "topic_label": "Betonung (kein doppeltes -s!)",
    "sentence": "He does ___ climbing very much!",
    "sentence_de": "Er mag Klettern wirklich sehr!",
    "blank_word": "like",
    "options": [
      "like",
      "likes",
      "liking",
      "to like"
    ],
    "rule_tip": "Auch bei betontem 'does' steht danach IMMER die Grundform ohne -s: 'He does like'!"
  },
  {
    "id": "sp_68",
    "topic": "emphatic",
    "topic_label": "Betonung (do = doch!)",
    "sentence": "\"You don't listen to me!\" – \"I ___ listen to you!\"",
    "sentence_de": "„Du hörst mir nicht zu!“ – „Ich höre dir doch zu!“",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "am",
      "listens"
    ],
    "rule_tip": "Bei 'I' benutzen wir 'do' zur Betonung: 'I DO listen!'"
  },
  {
    "id": "sp_69",
    "topic": "emphatic",
    "topic_label": "Betonung (does = doch!)",
    "sentence": "\"She never plays football.\" – \"She ___ play football on Fridays!\"",
    "sentence_de": "„Sie spielt nie Fußball.“ – „Sie spielt freitags doch Fußball!“",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "plays"
    ],
    "rule_tip": "Bei 'she' betonen wir mit 'does' + Grundform: 'She DOES play!'"
  },
  {
    "id": "sp_70",
    "topic": "emphatic",
    "topic_label": "Betonung (do = doch!)",
    "sentence": "\"We don't have time!\" – \"We ___ have time, don't worry!\"",
    "sentence_de": "„Wir haben keine Zeit!“ – „Wir haben doch Zeit, keine Sorge!“",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "are",
      "have"
    ],
    "rule_tip": "Bei 'we' (wir) benutzen wir 'do': 'We DO have time!'"
  },
  {
    "id": "sp_71",
    "topic": "emphatic",
    "topic_label": "Betonung (does = doch!)",
    "sentence": "\"Tom doesn't want to come.\" – \"He ___ want to come!\"",
    "sentence_de": "„Tom will nicht mitkommen.“ – „Er will doch mitkommen!“",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "wants"
    ],
    "rule_tip": "Bei 'he' (Tom) betonen wir mit 'does': 'He DOES want to come!'"
  },
  {
    "id": "sp_72",
    "topic": "emphatic",
    "topic_label": "Betonung (kein doppeltes -s!)",
    "sentence": "She does ___ a cool dog!",
    "sentence_de": "Sie hat wirklich einen coolen Hund!",
    "blank_word": "have",
    "options": [
      "have",
      "has",
      "having",
      "haves"
    ],
    "rule_tip": "Nach 'does' kommt immer die Grundform 'have' (nicht 'has'): 'She does have'!"
  },
  {
    "id": "sp_73",
    "topic": "emphatic",
    "topic_label": "Betonung (do = doch!)",
    "sentence": "I ___ love ice cream!",
    "sentence_de": "Ich liebe Eis wirklich sehr!",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "am",
      "loves"
    ],
    "rule_tip": "Starkes Betonen bei 'I': 'I DO love ice cream!'"
  },
  {
    "id": "sp_74",
    "topic": "emphatic",
    "topic_label": "Betonung (does = doch!)",
    "sentence": "\"Your dog doesn't eat apples.\" – \"It ___ eat apples!\"",
    "sentence_de": "„Dein Hund frisst keine Äpfel.“ – „Er frisst doch Äpfel!“",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "eats"
    ],
    "rule_tip": "Bei 'it' (der Hund) betonen wir mit 'does': 'It DOES eat apples!'"
  },
  {
    "id": "sp_75",
    "topic": "emphatic",
    "topic_label": "Betonung (do = doch!)",
    "sentence": "\"Your friends don't like reading.\" – \"They ___ like reading comics!\"",
    "sentence_de": "„Deine Freunde lesen nicht gerne.“ – „Sie lesen doch gerne Comics!“",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "are",
      "likes"
    ],
    "rule_tip": "Bei 'they' (Mehrzahl) betonen wir mit 'do': 'They DO like reading!'"
  },
  {
    "id": "sp_76",
    "topic": "emphatic",
    "topic_label": "Betonung (kein doppeltes -s!)",
    "sentence": "He does ___ swimming in summer!",
    "sentence_de": "Er geht im Sommer doch schwimmen!",
    "blank_word": "go",
    "options": [
      "go",
      "goes",
      "going",
      "to go"
    ],
    "rule_tip": "Nach betontem 'does' steht immer die Grundform 'go' (nicht 'goes')!"
  },
  {
    "id": "sp_77",
    "topic": "emphatic",
    "topic_label": "Betonung (does = doch!)",
    "sentence": "\"Ben doesn't help at home.\" – \"He ___ help his mum!\"",
    "sentence_de": "„Ben hilft zu Hause nicht.“ – „Er hilft seiner Mama doch!“",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "helps"
    ],
    "rule_tip": "Widerspruch ('doch!') bei 'he': 'He DOES help!'"
  },
  {
    "id": "sp_78",
    "topic": "emphatic",
    "topic_label": "Betonung (do = doch!)",
    "sentence": "\"You never do your homework!\" – \"I ___ do my homework!\"",
    "sentence_de": "„Du machst nie deine Hausaufgaben!“ – „Ich mache meine Hausaufgaben doch!“",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "am",
      "doing"
    ],
    "rule_tip": "Lustig, aber richtig: Das erste 'do' betont ('doch!'), das zweite 'do' heißt 'machen': 'I DO do my homework!'"
  },
  {
    "id": "sp_79",
    "topic": "emphatic",
    "topic_label": "Betonung (does = doch!)",
    "sentence": "My brother ___ like cooking pizza!",
    "sentence_de": "Mein Bruder kocht wirklich gerne Pizza!",
    "blank_word": "does",
    "options": [
      "does",
      "do",
      "is",
      "likes"
    ],
    "rule_tip": "'My brother' = he ➔ Betonung mit 'does' + Grundform 'like'."
  },
  {
    "id": "sp_80",
    "topic": "emphatic",
    "topic_label": "Betonung (do = doch!)",
    "sentence": "They ___ know the answer!",
    "sentence_de": "Sie kennen die Antwort doch!",
    "blank_word": "do",
    "options": [
      "do",
      "does",
      "are",
      "knows"
    ],
    "rule_tip": "Bei 'they' betonen wir mit 'do': 'They DO know the answer!'"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SIMPLE_PRESENT_DATA };
}
