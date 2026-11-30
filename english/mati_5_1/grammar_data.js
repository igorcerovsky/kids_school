// Kubi Kids School - Mati 5.1 English Grammar Exercises
const GRAMMAR_DATA = [
  {
    "id": "g_01",
    "topic": "to_be",
    "topic_label": "Verb 'to be'",
    "sentence": "I ___ from Leipzig.",
    "sentence_de": "Ich bin aus Leipzig.",
    "blank_word": "am",
    "options": [
      "am",
      "is",
      "are",
      "be"
    ],
    "rule_tip": "Regel: 'I' braucht immer 'am' (Ich bin).",
    "target": "am"
  },
  {
    "id": "g_02",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzform)",
    "sentence": "I___ eleven years old.",
    "sentence_de": "Ich bin elf Jahre alt.",
    "blank_word": "'m",
    "options": [
      "'m",
      "'s",
      "'re",
      "am"
    ],
    "rule_tip": "Regel: Die Kurzform von 'I am' ist 'I'm'.",
    "target": "'m"
  },
  {
    "id": "g_03",
    "topic": "to_be",
    "topic_label": "Verb 'to be'",
    "sentence": "Karam is from Egypt. He ___ eleven.",
    "sentence_de": "Karam kommt aus Ägypten. Er ist elf.",
    "blank_word": "is",
    "options": [
      "is",
      "are",
      "am",
      "'re"
    ],
    "rule_tip": "Regel: 'he / she / it' braucht 'is' (er/sie/es ist).",
    "target": "is"
  },
  {
    "id": "g_04",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzform)",
    "sentence": "Karam is from Egypt. He___ eleven.",
    "sentence_de": "Karam kommt aus Ägypten. Er ist elf.",
    "blank_word": "'s",
    "options": [
      "'s",
      "'re",
      "'m",
      "is"
    ],
    "rule_tip": "Regel: Die Kurzform von 'he is' ist 'he's'.",
    "target": "'s"
  },
  {
    "id": "g_05",
    "topic": "to_be",
    "topic_label": "Verb 'to be'",
    "sentence": "Ruby is my friend. She ___ eleven.",
    "sentence_de": "Ruby ist meine Freundin. Sie ist elf.",
    "blank_word": "is",
    "options": [
      "is",
      "are",
      "am",
      "be"
    ],
    "rule_tip": "Regel: 'she' (sie) braucht 'is'.",
    "target": "is"
  },
  {
    "id": "g_06",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzform)",
    "sentence": "Ruby is my friend. She___ eleven.",
    "sentence_de": "Ruby ist meine Freundin. Sie ist elf.",
    "blank_word": "'s",
    "options": [
      "'s",
      "'re",
      "'m",
      "is"
    ],
    "rule_tip": "Regel: Die Kurzform von 'she is' ist 'she's'.",
    "target": "'s"
  },
  {
    "id": "g_07",
    "topic": "to_be",
    "topic_label": "Verb 'to be'",
    "sentence": "Sherlock is a dog. It ___ very friendly.",
    "sentence_de": "Sherlock ist ein Hund. Es/Er ist sehr freundlich.",
    "blank_word": "is",
    "options": [
      "is",
      "are",
      "am",
      "be"
    ],
    "rule_tip": "Regel: 'it' (es/Tier/Sache) braucht 'is'.",
    "target": "is"
  },
  {
    "id": "g_08",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzform)",
    "sentence": "Sherlock is a dog. It___ very friendly.",
    "sentence_de": "Sherlock ist ein Hund. Es ist sehr freundlich.",
    "blank_word": "'s",
    "options": [
      "'s",
      "'re",
      "'m",
      "is"
    ],
    "rule_tip": "Regel: Die Kurzform von 'it is' ist 'it's'.",
    "target": "'s"
  },
  {
    "id": "g_09",
    "topic": "to_be",
    "topic_label": "Verb 'to be'",
    "sentence": "Ryan and Ruby ___ brother and sister.",
    "sentence_de": "Ryan und Ruby sind Bruder und Schwester.",
    "blank_word": "are",
    "options": [
      "are",
      "is",
      "am",
      "'s"
    ],
    "rule_tip": "Regel: Zwei Personen (Mehrzahl = 'they') ➔ 'are' (sind).",
    "target": "are"
  },
  {
    "id": "g_10",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzform)",
    "sentence": "Ryan and Ruby are brother and sister. They___ students.",
    "sentence_de": "Ryan und Ruby sind Bruder und Schwester. Sie sind Schüler.",
    "blank_word": "'re",
    "options": [
      "'re",
      "'s",
      "'m",
      "are"
    ],
    "rule_tip": "Regel: Die Kurzform von 'they are' ist 'they're'.",
    "target": "'re"
  },
  {
    "id": "g_11",
    "topic": "to_be",
    "topic_label": "Verb 'to be'",
    "sentence": "You ___ my best friend.",
    "sentence_de": "Du bist mein bester Freund.",
    "blank_word": "are",
    "options": [
      "are",
      "is",
      "am",
      "be"
    ],
    "rule_tip": "Regel: 'you' braucht immer 'are' (du bist / ihr seid).",
    "target": "are"
  },
  {
    "id": "g_12",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzform)",
    "sentence": "You___ my best friend.",
    "sentence_de": "Du bist mein bester Freund.",
    "blank_word": "'re",
    "options": [
      "'re",
      "'s",
      "'m",
      "are"
    ],
    "rule_tip": "Regel: Die Kurzform von 'you are' ist 'you're'.",
    "target": "'re"
  },
  {
    "id": "g_13",
    "topic": "to_be",
    "topic_label": "Verb 'to be'",
    "sentence": "We ___ late for school!",
    "sentence_de": "Wir sind zu spät für die Schule!",
    "blank_word": "are",
    "options": [
      "are",
      "is",
      "am",
      "be"
    ],
    "rule_tip": "Regel: 'we' (wir) braucht 'are'.",
    "target": "are"
  },
  {
    "id": "g_14",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzform)",
    "sentence": "We___ in the classroom.",
    "sentence_de": "Wir sind im Klassenzimmer.",
    "blank_word": "'re",
    "options": [
      "'re",
      "'s",
      "'m",
      "are"
    ],
    "rule_tip": "Regel: Die Kurzform von 'we are' ist 'we're'.",
    "target": "'re"
  },
  {
    "id": "g_15",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Verneinung)",
    "sentence": "I ___ not ten, I am eleven.",
    "sentence_de": "Ich bin nicht zehn, ich bin elf.",
    "blank_word": "am",
    "options": [
      "am",
      "is",
      "are",
      "be"
    ],
    "rule_tip": "Regel: Verneinung bei 'I': 'I am not' oder 'I'm not'.",
    "target": "am"
  },
  {
    "id": "g_16",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Verneinung)",
    "sentence": "I___ not tired.",
    "sentence_de": "Ich bin nicht müde.",
    "blank_word": "'m",
    "options": [
      "'m",
      "'s",
      "'re",
      "am"
    ],
    "rule_tip": "Regel: Kurzform der Verneinung: 'I'm not'.",
    "target": "'m"
  },
  {
    "id": "g_17",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Verneinung)",
    "sentence": "The teacher ___ not angry.",
    "sentence_de": "Der Lehrer ist nicht wütend.",
    "blank_word": "is",
    "options": [
      "is",
      "are",
      "am",
      "be"
    ],
    "rule_tip": "Regel: 'The teacher' (Einzahl) ➔ 'is not'.",
    "target": "is"
  },
  {
    "id": "g_18",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Verneinte Kurzform)",
    "sentence": "Sherlock ___ in the bedroom. He is in the garden.",
    "sentence_de": "Sherlock ist nicht im Schlafzimmer. Er ist im Garten.",
    "blank_word": "isn't",
    "options": [
      "isn't",
      "aren't",
      "'m not",
      "not is"
    ],
    "rule_tip": "Regel: Kurzform von 'is not' ist 'isn't'.",
    "target": "isn't"
  },
  {
    "id": "g_19",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Verneinte Kurzform)",
    "sentence": "The exercise books ___ on the desk.",
    "sentence_de": "Die Übungshefte sind nicht auf dem Tisch.",
    "blank_word": "aren't",
    "options": [
      "aren't",
      "isn't",
      "'m not",
      "not are"
    ],
    "rule_tip": "Regel: Mehrzahl verneint ➔ 'are not' wird zu 'aren't'.",
    "target": "aren't"
  },
  {
    "id": "g_20",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Frage)",
    "sentence": "___ you from Greenwich?",
    "sentence_de": "Kommst du aus Greenwich? / Seid ihr aus Greenwich?",
    "blank_word": "Are",
    "options": [
      "Are",
      "Is",
      "Am",
      "Do"
    ],
    "rule_tip": "Regel: Frage mit 'you' beginnt mit 'Are you...?'.",
    "target": "Are"
  },
  {
    "id": "g_21",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Frage)",
    "sentence": "___ Sherlock at school?",
    "sentence_de": "Ist Sherlock in der Schule?",
    "blank_word": "Is",
    "options": [
      "Is",
      "Are",
      "Am",
      "Do"
    ],
    "rule_tip": "Regel: Frage mit Einzahl ('Sherlock' = he/it) ➔ 'Is Sherlock...?'.",
    "target": "Is"
  },
  {
    "id": "g_22",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzantwort)",
    "sentence": "Are you ten? – No, I ___.",
    "sentence_de": "Bist du zehn? – Nein, bin ich nicht.",
    "blank_word": "'m not",
    "options": [
      "'m not",
      "isn't",
      "aren't",
      "not am"
    ],
    "rule_tip": "Regel: Negative Kurzantwort: 'No, I'm not.'",
    "target": "'m not"
  },
  {
    "id": "g_23",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzantwort)",
    "sentence": "Is Ruby your sister? – Yes, she ___.",
    "sentence_de": "Ist Ruby deine Schwester? – Ja, ist sie.",
    "blank_word": "is",
    "options": [
      "is",
      "'s",
      "are",
      "am"
    ],
    "rule_tip": "Regel: In positiven Kurzantworten NIE eine Kurzform: 'Yes, she is.' (nicht: Yes, she's).",
    "target": "is"
  },
  {
    "id": "g_24",
    "topic": "to_be",
    "topic_label": "Verb 'to be' (Kurzantwort)",
    "sentence": "Are they in the classroom? – Yes, they ___.",
    "sentence_de": "Sind sie im Klassenzimmer? – Ja, sind sie.",
    "blank_word": "are",
    "options": [
      "are",
      "'re",
      "is",
      "am"
    ],
    "rule_tip": "Regel: Positive Kurzantwort mit Vollform: 'Yes, they are.'",
    "target": "are"
  },
  {
    "id": "g_25",
    "topic": "there_is_are",
    "topic_label": "there is / there are",
    "sentence": "Look! ___ a dog in front of the school.",
    "sentence_de": "Schau! Da ist ein Hund vor der Schule.",
    "blank_word": "There is",
    "options": [
      "There is",
      "There are",
      "They are",
      "It are"
    ],
    "rule_tip": "Regel: Einzahl ('a dog') ➔ 'There is' (da ist / es gibt ein).",
    "target": "There is"
  },
  {
    "id": "g_26",
    "topic": "there_is_are",
    "topic_label": "there is / there are (Kurzform)",
    "sentence": "Look! ___ a dog in front of the school.",
    "sentence_de": "Schau! Da ist ein Hund vor der Schule.",
    "blank_word": "There's",
    "options": [
      "There's",
      "There're",
      "They're",
      "It's"
    ],
    "rule_tip": "Regel: Die Kurzform von 'There is' ist 'There's'.",
    "target": "There's"
  },
  {
    "id": "g_27",
    "topic": "there_is_are",
    "topic_label": "there is / there are",
    "sentence": "In the classroom, ___ 20 desks.",
    "sentence_de": "Im Klassenzimmer gibt es 20 Tische.",
    "blank_word": "there are",
    "options": [
      "there are",
      "there is",
      "there's",
      "it is"
    ],
    "rule_tip": "Regel: Mehrzahl ('20 desks') ➔ 'there are' (da sind / es gibt).",
    "target": "there are"
  },
  {
    "id": "g_28",
    "topic": "there_is_are",
    "topic_label": "there is / there are",
    "sentence": "Look, ___ two cats under the bed.",
    "sentence_de": "Schau, da sind zwei Katzen unter dem Bett.",
    "blank_word": "there are",
    "options": [
      "there are",
      "there is",
      "there's",
      "they is"
    ],
    "rule_tip": "Regel: Mehrzahl ('two cats') ➔ 'there are'.",
    "target": "there are"
  },
  {
    "id": "g_29",
    "topic": "there_is_are",
    "topic_label": "there is / there are (Frage)",
    "sentence": "___ a table in the picture?",
    "sentence_de": "Gibt es einen Tisch auf dem Bild?",
    "blank_word": "Is there",
    "options": [
      "Is there",
      "Are there",
      "There is",
      "There are"
    ],
    "rule_tip": "Regel: Frage bei Einzahl ➔ 'Is there a ...?'.",
    "target": "Is there"
  },
  {
    "id": "g_30",
    "topic": "there_is_are",
    "topic_label": "there is / there are (Frage)",
    "sentence": "___ any chairs in the room?",
    "sentence_de": "Gibt es Stühle im Zimmer?",
    "blank_word": "Are there",
    "options": [
      "Are there",
      "Is there",
      "There are",
      "There is"
    ],
    "rule_tip": "Regel: Frage bei Mehrzahl ('chairs') ➔ 'Are there ...?'.",
    "target": "Are there"
  },
  {
    "id": "g_31",
    "topic": "there_is_are",
    "topic_label": "there is / there are",
    "sentence": "___ a clock on the wall.",
    "sentence_de": "Da ist eine Uhr an der Wand.",
    "blank_word": "There is",
    "options": [
      "There is",
      "There are",
      "They are",
      "Are there"
    ],
    "rule_tip": "Regel: Einzahl ('a clock') ➔ 'There is'.",
    "target": "There is"
  },
  {
    "id": "g_32",
    "topic": "there_is_are",
    "topic_label": "there is / there are (Verneinung)",
    "sentence": "___ any students in the hall. It is empty.",
    "sentence_de": "Da sind keine Schüler in der Halle. Sie ist leer.",
    "blank_word": "There aren't",
    "options": [
      "There aren't",
      "There isn't",
      "There not",
      "Aren't there"
    ],
    "rule_tip": "Regel: Verneinung bei Mehrzahl ➔ 'There aren't' (es gibt keine).",
    "target": "There aren't"
  },
  {
    "id": "g_33",
    "topic": "there_is_are",
    "topic_label": "there is / there are (Frage)",
    "sentence": "___ a recording studio at your school?",
    "sentence_de": "Gibt es ein Tonstudio an deiner Schule?",
    "blank_word": "Is there",
    "options": [
      "Is there",
      "Are there",
      "There is",
      "There are"
    ],
    "rule_tip": "Regel: Frage bei Einzahl ('a recording studio') ➔ 'Is there ...?'.",
    "target": "Is there"
  },
  {
    "id": "g_34",
    "topic": "can_cant",
    "topic_label": "can / can't",
    "sentence": "I ___ draw a cat. Look at my picture!",
    "sentence_de": "Ich kann eine Katze zeichnen. Schau dir mein Bild an!",
    "blank_word": "can",
    "options": [
      "can",
      "can't",
      "am",
      "do"
    ],
    "rule_tip": "Regel: Fähigkeit ausdrücken ('können') ➔ 'can' + Grundform.",
    "target": "can"
  },
  {
    "id": "g_35",
    "topic": "can_cant",
    "topic_label": "can / can't (Verneinung)",
    "sentence": "I ___ sing. My voice sounds terrible!",
    "sentence_de": "Ich kann nicht singen. Meine Stimme klingt schrecklich!",
    "blank_word": "can't",
    "options": [
      "can't",
      "can",
      "don't",
      "am not"
    ],
    "rule_tip": "Regel: Unfähigkeit ('kann nicht') ➔ 'can't' (cannot).",
    "target": "can't"
  },
  {
    "id": "g_36",
    "topic": "can_cant",
    "topic_label": "can / can't (Verneinung)",
    "sentence": "Ryan ___ take Sherlock to school.",
    "sentence_de": "Ryan kann Sherlock nicht mit in die Schule nehmen.",
    "blank_word": "can't",
    "options": [
      "can't",
      "can",
      "isn't",
      "not can"
    ],
    "rule_tip": "Regel: 'kann nicht / darf nicht' ➔ 'can't'.",
    "target": "can't"
  },
  {
    "id": "g_37",
    "topic": "can_cant",
    "topic_label": "can / can't (Frage)",
    "sentence": "___ you sing?",
    "sentence_de": "Kannst du singen?",
    "blank_word": "Can",
    "options": [
      "Can",
      "Are",
      "Do",
      "Is"
    ],
    "rule_tip": "Regel: Frage nach Können beginnt mit 'Can you ...?'.",
    "target": "Can"
  },
  {
    "id": "g_38",
    "topic": "can_cant",
    "topic_label": "can / can't (Bitte)",
    "sentence": "___ I use your red pen, please?",
    "sentence_de": "Kann ich bitte deinen roten Füller benutzen?",
    "blank_word": "Can",
    "options": [
      "Can",
      "Do",
      "Am",
      "Are"
    ],
    "rule_tip": "Regel: Höfliche Bitte ➔ 'Can I ..., please?'.",
    "target": "Can"
  },
  {
    "id": "g_39",
    "topic": "can_cant",
    "topic_label": "can / can't (Frage)",
    "sentence": "Where ___ we sit?",
    "sentence_de": "Wo können wir sitzen?",
    "blank_word": "can",
    "options": [
      "can",
      "are",
      "do",
      "is"
    ],
    "rule_tip": "Regel: Frage mit Fragewort: 'Where can we sit?'.",
    "target": "can"
  },
  {
    "id": "g_40",
    "topic": "can_cant",
    "topic_label": "can / can't (Kurzantwort)",
    "sentence": "Can you ride a bike? – Yes, I ___.",
    "sentence_de": "Kannst du Fahrrad fahren? – Ja, kann ich.",
    "blank_word": "can",
    "options": [
      "can",
      "can't",
      "am",
      "do"
    ],
    "rule_tip": "Regel: Positive Kurzantwort: 'Yes, I can.'",
    "target": "can"
  },
  {
    "id": "g_41",
    "topic": "can_cant",
    "topic_label": "can / can't (Kurzantwort)",
    "sentence": "Can Sherlock speak English? – No, he ___.",
    "sentence_de": "Kann Sherlock Englisch sprechen? – Nein, kann er nicht.",
    "blank_word": "can't",
    "options": [
      "can't",
      "can",
      "isn't",
      "doesn't"
    ],
    "rule_tip": "Regel: Negative Kurzantwort: 'No, he can't.'",
    "target": "can't"
  },
  {
    "id": "g_42",
    "topic": "can_cant",
    "topic_label": "can / can't (Kurzantwort)",
    "sentence": "Can we sit together, please? – Yes, you ___.",
    "sentence_de": "Können wir bitte zusammensitzen? – Ja, könnt ihr.",
    "blank_word": "can",
    "options": [
      "can",
      "can't",
      "are",
      "have"
    ],
    "rule_tip": "Regel: Erlaubnis erteilen: 'Yes, you can.'",
    "target": "can"
  },
  {
    "id": "g_43",
    "topic": "question_words",
    "topic_label": "Fragewörter (What)",
    "sentence": "___ is your name?",
    "sentence_de": "Wie heißt du? (Was ist dein Name?)",
    "blank_word": "What",
    "options": [
      "What",
      "Who",
      "Where",
      "Why"
    ],
    "rule_tip": "Regel: Frage nach einer Sache/einem Namen ➔ 'What' (Was / Wie).",
    "target": "What"
  },
  {
    "id": "g_44",
    "topic": "question_words",
    "topic_label": "Fragewörter (Who)",
    "sentence": "___ is it? – It’s Lily!",
    "sentence_de": "Wer ist es? – Es ist Lily!",
    "blank_word": "Who",
    "options": [
      "Who",
      "What",
      "Where",
      "Why"
    ],
    "rule_tip": "Regel: Frage nach einer Person ➔ 'Who' (Wer).",
    "target": "Who"
  },
  {
    "id": "g_45",
    "topic": "question_words",
    "topic_label": "Fragewörter (Where)",
    "sentence": "___ is Sherlock? – In the bedroom under the bed.",
    "sentence_de": "Wo ist Sherlock? – Im Schlafzimmer unter dem Bett.",
    "blank_word": "Where",
    "options": [
      "Where",
      "Who",
      "What",
      "Why"
    ],
    "rule_tip": "Regel: Frage nach einem Ort ➔ 'Where' (Wo).",
    "target": "Where"
  },
  {
    "id": "g_46",
    "topic": "question_words",
    "topic_label": "Fragewörter (Why)",
    "sentence": "___ are you sad? – Because I lost my pen.",
    "sentence_de": "Warum bist du traurig? – Weil ich meinen Füller verloren habe.",
    "blank_word": "Why",
    "options": [
      "Why",
      "Who",
      "Where",
      "What"
    ],
    "rule_tip": "Regel: Frage nach dem Grund ➔ 'Why' (Warum). Antwort oft mit 'Because...'.",
    "target": "Why"
  },
  {
    "id": "g_47",
    "topic": "question_words",
    "topic_label": "Fragewörter (How)",
    "sentence": "___ are you? – I’m fine, thanks!",
    "sentence_de": "Wie geht es dir? – Mir geht es gut, danke!",
    "blank_word": "How",
    "options": [
      "How",
      "Who",
      "Where",
      "Why"
    ],
    "rule_tip": "Regel: Frage nach dem Befinden ➔ 'How are you?' (Wie geht es dir?).",
    "target": "How"
  },
  {
    "id": "g_48",
    "topic": "question_words",
    "topic_label": "Fragewörter (How old)",
    "sentence": "___ old are you? – I’m eleven.",
    "sentence_de": "Wie alt bist du? – Ich bin elf.",
    "blank_word": "How",
    "options": [
      "How",
      "What",
      "Where",
      "Who"
    ],
    "rule_tip": "Regel: Nach dem Alter fragen ➔ 'How old are you?'.",
    "target": "How"
  },
  {
    "id": "g_49",
    "topic": "question_words",
    "topic_label": "Fragewörter (Who)",
    "sentence": "___ is that over there? – That is my friend Ryan.",
    "sentence_de": "Wer ist das da drüben? – Das ist mein Freund Ryan.",
    "blank_word": "Who",
    "options": [
      "Who",
      "What",
      "Where",
      "Why"
    ],
    "rule_tip": "Regel: Frage nach einer Person ➔ 'Who is that?'.",
    "target": "Who"
  },
  {
    "id": "g_49b",
    "topic": "question_words",
    "topic_label": "Fragewörter (What)",
    "sentence": "___ is your favourite lesson? – Art!",
    "sentence_de": "Was ist dein Lieblingsfach? – Kunst!",
    "blank_word": "What",
    "options": [
      "What",
      "Who",
      "Where",
      "Why"
    ],
    "rule_tip": "Regel: Frage nach einer Sache ➔ 'What is your favourite lesson?'.",
    "target": "What"
  },
  {
    "id": "g_50",
    "topic": "question_words",
    "topic_label": "Fragewörter (What colour)",
    "sentence": "___ colour is your room? – It’s green.",
    "sentence_de": "Welche Farbe hat dein Zimmer? – Es ist grün.",
    "blank_word": "What",
    "options": [
      "What",
      "Who",
      "Where",
      "How"
    ],
    "rule_tip": "Regel: Nach Farben fragen ➔ 'What colour is...?'.",
    "target": "What"
  },
  {
    "id": "g_51",
    "topic": "question_words",
    "topic_label": "Fragewörter (When)",
    "sentence": "___ is the break? – After the second lesson.",
    "sentence_de": "Wann ist die Pause? – Nach der zweiten Stunde.",
    "blank_word": "When",
    "options": [
      "When",
      "Where",
      "Who",
      "What"
    ],
    "rule_tip": "Regel: Frage nach der Zeit ➔ 'When' (Wann).",
    "target": "When"
  },
  {
    "id": "g_52",
    "topic": "question_words",
    "topic_label": "Fragewörter (What's wrong)",
    "sentence": "___ ’s wrong? – I can’t find my ruler.",
    "sentence_de": "Was ist los? – Ich kann mein Lineal nicht finden.",
    "blank_word": "What",
    "options": [
      "What",
      "Who",
      "Where",
      "Why"
    ],
    "rule_tip": "Regel: 'Was ist los / Was stimmt nicht?' ➔ 'What's wrong?'.",
    "target": "What"
  },
  {
    "id": "g_53",
    "topic": "question_words",
    "topic_label": "Fragewörter (Where)",
    "sentence": "___ are my pencils? – In your pencil case.",
    "sentence_de": "Wo sind meine Bleistifte? – In deinem Mäppchen.",
    "blank_word": "Where",
    "options": [
      "Where",
      "Who",
      "What",
      "Why"
    ],
    "rule_tip": "Regel: Frage nach dem Ort von Gegenständen ➔ 'Where are ...?'.",
    "target": "Where"
  },
  {
    "id": "g_54",
    "topic": "imperative",
    "topic_label": "Imperativ (Befehlsform)",
    "sentence": "___ at this picture in my book!",
    "sentence_de": "Schau dir dieses Bild in meinem Buch an!",
    "blank_word": "Look",
    "options": [
      "Look",
      "Looks",
      "Looking",
      "To look"
    ],
    "rule_tip": "Regel: Der Imperativ ist die Grundform des Verbs ohne 'to': 'Look!'.",
    "target": "Look"
  },
  {
    "id": "g_55",
    "topic": "imperative",
    "topic_label": "Imperativ (Befehlsform)",
    "sentence": "___ me your new skates, please.",
    "sentence_de": "Zeig mir bitte deine neuen Rollschuhe.",
    "blank_word": "Show",
    "options": [
      "Show",
      "Shows",
      "Showing",
      "To show"
    ],
    "rule_tip": "Regel: Aufforderung mit der Grundform: 'Show me...'.",
    "target": "Show"
  },
  {
    "id": "g_56",
    "topic": "imperative",
    "topic_label": "Imperativ (Befehlsform)",
    "sentence": "___ your exercise books, students!",
    "sentence_de": "Öffnet eure Übungshefte, Schüler!",
    "blank_word": "Open",
    "options": [
      "Open",
      "Opens",
      "Opening",
      "To open"
    ],
    "rule_tip": "Regel: Imperativ im Plural bleibt gleich: 'Open your books!'.",
    "target": "Open"
  },
  {
    "id": "g_57",
    "topic": "imperative",
    "topic_label": "Imperativ (Befehlsform)",
    "sentence": "___ here, Sherlock! Good dog.",
    "sentence_de": "Komm hierher, Sherlock! Braver Hund.",
    "blank_word": "Come",
    "options": [
      "Come",
      "Comes",
      "Coming",
      "To come"
    ],
    "rule_tip": "Regel: Aufforderung: 'Come here!'.",
    "target": "Come"
  },
  {
    "id": "g_58",
    "topic": "imperative",
    "topic_label": "Imperativ von 'to be'",
    "sentence": "___ quiet! People are in the library.",
    "sentence_de": "Seid leise! Leute sind in der Bibliothek.",
    "blank_word": "Be",
    "options": [
      "Be",
      "Are",
      "Is",
      "Am"
    ],
    "rule_tip": "Regel: Der Imperativ von 'to be' heißt 'Be': 'Be quiet!' (Sei / Seid leise!).",
    "target": "Be"
  },
  {
    "id": "g_59",
    "topic": "imperative",
    "topic_label": "Verneinter Imperativ",
    "sentence": "___ worry! Everything is OK.",
    "sentence_de": "Mach dir keine Sorgen! Alles ist gut.",
    "blank_word": "Don’t",
    "options": [
      "Don’t",
      "Not",
      "No",
      "Doesn’t"
    ],
    "rule_tip": "Regel: Der verneinte Imperativ fängt immer mit 'Don't' an: 'Don't worry!'.",
    "target": "Don’t"
  },
  {
    "id": "g_60",
    "topic": "imperative",
    "topic_label": "Verneinter Imperativ",
    "sentence": "___ be late for school!",
    "sentence_de": "Komm nicht zu spät zur Schule!",
    "blank_word": "Don’t",
    "options": [
      "Don’t",
      "Not",
      "No",
      "Never"
    ],
    "rule_tip": "Regel: 'Komm nicht zu spät' ➔ 'Don't be late!'.",
    "target": "Don’t"
  },
  {
    "id": "g_61",
    "topic": "imperative",
    "topic_label": "Verneinter Imperativ",
    "sentence": "___ shout in the classroom!",
    "sentence_de": "Schreit nicht im Klassenzimmer!",
    "blank_word": "Don’t",
    "options": [
      "Don’t",
      "Not",
      "No",
      "Doesn’t"
    ],
    "rule_tip": "Regel: Verneinung einer Aufforderung ➔ 'Don't' + Verb: 'Don't shout!'.",
    "target": "Don’t"
  },
  {
    "id": "g_62",
    "topic": "imperative",
    "topic_label": "Vorschläge mit 'Let's'",
    "sentence": "___ play football on the sports ground!",
    "sentence_de": "Lasst uns Fußball auf dem Sportplatz spielen!",
    "blank_word": "Let’s",
    "options": [
      "Let’s",
      "Let",
      "Lets",
      "We"
    ],
    "rule_tip": "Regel: Vorschlag für die Gruppe ('Lass uns') ➔ 'Let's' (mit Apostroph).",
    "target": "Let’s"
  },
  {
    "id": "g_63",
    "topic": "imperative",
    "topic_label": "Vorschläge mit 'Let's'",
    "sentence": "I’m bored. ___ go home!",
    "sentence_de": "Mir ist langweilig. Lass uns nach Hause gehen!",
    "blank_word": "Let’s",
    "options": [
      "Let’s",
      "Let",
      "We",
      "Go"
    ],
    "rule_tip": "Regel: 'Lass uns gehen' ➔ 'Let's go!'.",
    "target": "Let’s"
  },
  {
    "id": "g_64",
    "topic": "imperative",
    "topic_label": "Vorschläge mit 'Let's'",
    "sentence": "___ watch funny videos together.",
    "sentence_de": "Lasst uns zusammen lustige Videos ansehen.",
    "blank_word": "Let’s",
    "options": [
      "Let’s",
      "Let",
      "Lets",
      "Do"
    ],
    "rule_tip": "Regel: 'Let's watch videos!'.",
    "target": "Let’s"
  },
  {
    "id": "g_65",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (my)",
    "sentence": "I live here. This is ___ house.",
    "sentence_de": "Ich wohne hier. Das ist mein Haus.",
    "blank_word": "my",
    "options": [
      "my",
      "your",
      "his",
      "her"
    ],
    "rule_tip": "Regel: Zu 'I' (ich) gehört 'my' (mein/meine).",
    "target": "my"
  },
  {
    "id": "g_66",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (your)",
    "sentence": "Where is ___ schoolbag, Ryan?",
    "sentence_de": "Wo ist deine Schultasche, Ryan?",
    "blank_word": "your",
    "options": [
      "your",
      "my",
      "his",
      "its"
    ],
    "rule_tip": "Regel: Zu 'you' (du) gehört 'your' (dein/deine).",
    "target": "your"
  },
  {
    "id": "g_67",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (his)",
    "sentence": "Ryan is in the classroom. ___ pencil case is green.",
    "sentence_de": "Ryan ist im Klassenzimmer. Sein Federmäppchen ist grün.",
    "blank_word": "His",
    "options": [
      "His",
      "Her",
      "Its",
      "Their"
    ],
    "rule_tip": "Regel: Ryan ist männlich ('he') ➔ 'his' (sein/seine).",
    "target": "His"
  },
  {
    "id": "g_68",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (her)",
    "sentence": "Ruby is eleven. ___ favourite colour is blue.",
    "sentence_de": "Ruby ist elf. Ihre Lieblingsfarbe ist Blau.",
    "blank_word": "Her",
    "options": [
      "Her",
      "His",
      "Its",
      "Your"
    ],
    "rule_tip": "Regel: Ruby ist weiblich ('she') ➔ 'her' (ihr/ihre).",
    "target": "Her"
  },
  {
    "id": "g_69",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (its)",
    "sentence": "Sherlock is a dog. That is ___ bed.",
    "sentence_de": "Sherlock ist ein Hund. Das ist sein Bett.",
    "blank_word": "its",
    "options": [
      "its",
      "his",
      "her",
      "their"
    ],
    "rule_tip": "Regel: Bei Tieren / Sachen ('it') verwendet man 'its' (sein/ihr - OHNE Apostroph!).",
    "target": "its"
  },
  {
    "id": "g_70",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (our)",
    "sentence": "We are students at TTS. ___ teacher is Mrs Wilson.",
    "sentence_de": "Wir sind Schüler an der TTS. Unsere Lehrerin ist Frau Wilson.",
    "blank_word": "Our",
    "options": [
      "Our",
      "Their",
      "Your",
      "My"
    ],
    "rule_tip": "Regel: Zu 'we' (wir) gehört 'our' (unser/unsere).",
    "target": "Our"
  },
  {
    "id": "g_71",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (their)",
    "sentence": "Ryan and Ruby are in the garden. ___ mum is at home.",
    "sentence_de": "Ryan und Ruby sind im Garten. Ihre Mutter ist zu Hause.",
    "blank_word": "Their",
    "options": [
      "Their",
      "Our",
      "His",
      "Her"
    ],
    "rule_tip": "Regel: Mehrere Personen ('they') ➔ 'their' (ihr/ihre).",
    "target": "Their"
  },
  {
    "id": "g_72",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (my)",
    "sentence": "Where are ___ pencils? I can’t find them in my bag.",
    "sentence_de": "Wo sind meine Bleistifte? Ich kann sie nicht in meiner Tasche finden.",
    "blank_word": "my",
    "options": [
      "my",
      "your",
      "his",
      "their"
    ],
    "rule_tip": "Regel: 'meine Bleistifte' ➔ 'my pencils'.",
    "target": "my"
  },
  {
    "id": "g_73",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (your - Plural)",
    "sentence": "Karam and Lily, open ___ books, please.",
    "sentence_de": "Karam und Lily, öffnet bitte eure Bücher.",
    "blank_word": "your",
    "options": [
      "your",
      "their",
      "our",
      "his"
    ],
    "rule_tip": "Regel: Anrede an mehrere ('ihr') ➔ 'your' (euer / eure).",
    "target": "your"
  },
  {
    "id": "g_74",
    "topic": "pronouns",
    "topic_label": "Possessivbegleiter (his)",
    "sentence": "That’s Ryan over there with ___ best friend Sherlock.",
    "sentence_de": "Das da drüben ist Ryan mit seinem besten Freund Sherlock.",
    "blank_word": "his",
    "options": [
      "his",
      "her",
      "its",
      "my"
    ],
    "rule_tip": "Regel: Ryans bester Freund (er) ➔ 'his best friend'.",
    "target": "his"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GRAMMAR_DATA };
}
