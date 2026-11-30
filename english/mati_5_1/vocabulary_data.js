const VOCABULARY_DATA = [
  {
    "id": 1,
    "english": "to cook",
    "german": "kochen",
    "sentence": "Cooking is great!",
    "sentence_de": "Kochen ist toll!",
    "target": "Cooking",
    "category": "actions"
  },
  {
    "id": 2,
    "english": "netball",
    "german": "Korbball",
    "sentence": "Netball is a girls’ game at British schools.",
    "sentence_de": "Netball ist ein Mädchenspiel an britischen Schulen.",
    "target": "Netball",
    "category": "school"
  },
  {
    "id": 3,
    "english": "he’s",
    "german": "er ist",
    "sentence": "Karam is from Egypt. He’s eleven.",
    "sentence_de": "Karam kommt aus Ägypten. Er ist elf.",
    "target": "He’s",
    "category": "grammar"
  },
  {
    "id": 4,
    "english": "good",
    "german": "gut",
    "sentence": "Ryan and Sherlock are good friends.",
    "sentence_de": "Ryan und Sherlock sind gute Freunde.",
    "target": "good",
    "category": "descriptions"
  },
  {
    "id": 5,
    "english": "brother",
    "german": "Bruder",
    "sentence": "Ryan and Ruby are brother and sister.",
    "sentence_de": "Ryan und Ruby sind Bruder und Schwester.",
    "target": "brother",
    "category": "family_friends"
  },
  {
    "id": 6,
    "english": "Who is it?",
    "german": "Wer ist es?",
    "sentence": "Who is it? – It’s Lily!",
    "sentence_de": "Wer ist es? – Es ist Lily!",
    "target": "Who is it?",
    "category": "phrases"
  },
  {
    "id": 7,
    "english": "or",
    "german": "oder",
    "sentence": "“My favourite colour is blue.” – Is it Ruby or Ryan?",
    "sentence_de": "„Meine Lieblingsfarbe ist Blau.“ – Ist es Ruby oder Ryan?",
    "target": "or",
    "category": "grammar"
  },
  {
    "id": 8,
    "english": "hobby / hobbies",
    "german": "Hobby",
    "sentence": "Cooking and taking photos are two great hobbies.",
    "sentence_de": "Kochen und Fotografieren sind zwei tolle Hobbys.",
    "target": "hobbies",
    "category": "grammar"
  },
  {
    "id": 9,
    "english": "You too?",
    "german": "Du/ihr/Sie auch?",
    "sentence": "I’m from Leipzig. You too?",
    "sentence_de": "Ich komme aus Leipzig. Du auch?",
    "target": "You too?",
    "category": "phrases"
  },
  {
    "id": 10,
    "english": "to watch",
    "german": "beobachten; (sich) ansehen; zuschauen",
    "sentence": "Let’s watch videos.",
    "sentence_de": "Lass uns Videos ansehen.",
    "target": "watch",
    "category": "actions"
  },
  {
    "id": 11,
    "english": "you’re (= you are)",
    "german": "du bist; Sie sind",
    "sentence": "You’re my best friend.",
    "sentence_de": "Du bist mein bester Freund.",
    "target": "You’re",
    "category": "grammar"
  },
  {
    "id": 12,
    "english": "My turn.",
    "german": "Ich bin dran.",
    "sentence": "It’s my turn.",
    "sentence_de": "Ich bin dran.",
    "target": "my turn",
    "category": "phrases"
  },
  {
    "id": 13,
    "english": "to draw",
    "german": "zeichnen",
    "sentence": "I can draw a cat.",
    "sentence_de": "Ich kann eine Katze zeichnen.",
    "target": "draw",
    "category": "actions"
  },
  {
    "id": 14,
    "english": "picture",
    "german": "Bild; Foto",
    "sentence": "You draw a picture.",
    "sentence_de": "Du zeichnest ein Bild.",
    "target": "picture",
    "category": "grammar"
  },
  {
    "id": 15,
    "english": "pet",
    "german": "Haustier",
    "sentence": "Sherlock is a pet.",
    "sentence_de": "Sherlock ist ein Haustier.",
    "target": "pet",
    "category": "family_friends"
  },
  {
    "id": 16,
    "english": "game",
    "german": "Spiel",
    "sentence": "We can play my new game.",
    "sentence_de": "Wir können mein neues Spiel spielen.",
    "target": "game",
    "category": "grammar"
  },
  {
    "id": 17,
    "english": "to sing",
    "german": "singen",
    "sentence": "Can you sing?",
    "sentence_de": "Kannst du singen?",
    "target": "sing",
    "category": "actions"
  },
  {
    "id": 18,
    "english": "horse",
    "german": "Pferd",
    "sentence": "You can ride a bike or a horse.",
    "sentence_de": "Du kannst Fahrrad oder ein Pferd reiten.",
    "target": "horse",
    "category": "family_friends"
  },
  {
    "id": 19,
    "english": "to dance",
    "german": "tanzen",
    "sentence": "I like dancing.",
    "sentence_de": "Ich tanze gerne.",
    "target": "dancing",
    "category": "actions"
  },
  {
    "id": 20,
    "english": "at Ruby and Ryan’s house",
    "german": "bei Ruby und Ryan zu Hause",
    "sentence": "Sherlock lives at Ruby and Ryan’s house.",
    "sentence_de": "Sherlock lebt bei Ruby und Ryan zu Hause.",
    "target": "at Ruby and Ryan’s house",
    "category": "family_friends"
  },
  {
    "id": 21,
    "english": "house",
    "german": "Haus",
    "sentence": "Karam’s house is in Greenwich.",
    "sentence_de": "Karams Haus ist in Greenwich.",
    "target": "house",
    "category": "family_friends"
  },
  {
    "id": 22,
    "english": "bored",
    "german": "gelangweilt",
    "sentence": "I’m bored.",
    "sentence_de": "Ich bin gelangweilt.",
    "target": "bored",
    "category": "descriptions"
  },
  {
    "id": 23,
    "english": "Let’s …",
    "german": "Lass(t) uns …",
    "sentence": "Let’s play in the park!",
    "sentence_de": "Lass uns im Park spielen!",
    "target": "Let’s",
    "category": "phrases"
  },
  {
    "id": 24,
    "english": "to go (to)",
    "german": "gehen (zu/nach); fahren (zu/nach)",
    "sentence": "I live in Greenwich now and I go to a new school.",
    "sentence_de": "Ich lebe jetzt in Greenwich und gehe auf eine neue Schule.",
    "target": "go to",
    "category": "actions"
  },
  {
    "id": 25,
    "english": "to",
    "german": "zu; nach; auf; in",
    "sentence": "Let’s go to school.",
    "sentence_de": "Lass uns zur Schule gehen.",
    "target": "to",
    "category": "grammar"
  },
  {
    "id": 26,
    "english": "How are you?",
    "german": "Wie geht es dir?; Wie geht es euch?; Wie geht es Ihnen?",
    "sentence": "How are you? – I’m OK.",
    "sentence_de": "Wie geht es dir? – Mir geht es gut.",
    "target": "How are you?",
    "category": "phrases"
  },
  {
    "id": 27,
    "english": "fine",
    "german": "gut; in Ordnung; schön",
    "sentence": "I’m fine.",
    "sentence_de": "Mir geht es gut.",
    "target": "fine",
    "category": "descriptions"
  },
  {
    "id": 28,
    "english": "Thanks.",
    "german": "Danke.",
    "sentence": "Thanks for the photos.",
    "sentence_de": "Danke für die Fotos.",
    "target": "Thanks",
    "category": "phrases"
  },
  {
    "id": 29,
    "english": "this",
    "german": "dies; diese/-r/-s",
    "sentence": "This is my dog.",
    "sentence_de": "Das ist mein Hund.",
    "target": "This",
    "category": "grammar"
  },
  {
    "id": 30,
    "english": "she",
    "german": "sie",
    "sentence": "Ruby is my friend. She is eleven.",
    "sentence_de": "Ruby ist meine Freundin. Sie ist elf.",
    "target": "She",
    "category": "grammar"
  },
  {
    "id": 31,
    "english": "here",
    "german": "hier",
    "sentence": "This is my house. I live here.",
    "sentence_de": "Das ist mein Haus. Ich wohne hier.",
    "target": "here",
    "category": "grammar"
  },
  {
    "id": 32,
    "english": "tomorrow",
    "german": "morgen",
    "sentence": "Today is Friday. Tomorrow is Saturday.",
    "sentence_de": "Heute ist Freitag. Morgen ist Samstag.",
    "target": "Tomorrow",
    "category": "grammar"
  },
  {
    "id": 33,
    "english": "the first day of school",
    "german": "der erste Schultag",
    "sentence": "Today is the first day of school.",
    "sentence_de": "Heute ist der erste Schultag.",
    "target": "the first day of school",
    "category": "school"
  },
  {
    "id": 34,
    "english": "yes",
    "german": "ja",
    "sentence": "Are you from Greenwich? – Yes, you too?",
    "sentence_de": "Kommst du aus Greenwich? – Ja, du auch?",
    "target": "Yes",
    "category": "phrases"
  },
  {
    "id": 35,
    "english": "Come on!",
    "german": "Komm(t) schon!; Komm(t) jetzt!",
    "sentence": "Come on! I’m bored, let’s go!",
    "sentence_de": "Komm schon! Mir ist langweilig, lass uns gehen!",
    "target": "Come on!",
    "category": "phrases"
  },
  {
    "id": 36,
    "english": "to come",
    "german": "kommen",
    "sentence": "Can you come to my house tomorrow?",
    "sentence_de": "Kannst du morgen zu mir nach Hause kommen?",
    "target": "come to",
    "category": "actions"
  },
  {
    "id": 37,
    "english": "It’s time for …",
    "german": "Es ist Zeit für …",
    "sentence": "It’s time for school, let’s go.",
    "sentence_de": "Es ist Zeit für die Schule, lass uns gehen.",
    "target": "It’s time for",
    "category": "grammar"
  },
  {
    "id": 38,
    "english": "ice cream",
    "german": "Eis; Eiscreme",
    "sentence": "The friends like ice cream.",
    "sentence_de": "Die Freunde mögen Eis.",
    "target": "ice cream",
    "category": "family_friends"
  },
  {
    "id": 39,
    "english": "can’t",
    "german": "kann nicht; können nicht",
    "sentence": "I can’t sing. Can you?",
    "sentence_de": "Ich kann nicht singen. Kannst du es?",
    "target": "can’t",
    "category": "grammar"
  },
  {
    "id": 40,
    "english": "me",
    "german": "mich; mir",
    "sentence": "Can you see me?",
    "sentence_de": "Kannst du mich sehen?",
    "target": "me",
    "category": "grammar"
  },
  {
    "id": 41,
    "english": "thing",
    "german": "Ding; Sache",
    "sentence": "What is that thing on your desk?",
    "sentence_de": "Was ist das für ein Ding auf deinem Schreibtisch?",
    "target": "thing",
    "category": "school"
  },
  {
    "id": 42,
    "english": "exercise book",
    "german": "Übungsheft",
    "sentence": "The exercise books are blue and orange.",
    "sentence_de": "Die Übungshefte sind blau und orange.",
    "target": "exercise books",
    "category": "school"
  },
  {
    "id": 43,
    "english": "marker",
    "german": "Leuchtstift",
    "sentence": "I have two markers.",
    "sentence_de": "Ich habe zwei Leuchtstifte.",
    "target": "markers",
    "category": "school"
  },
  {
    "id": 44,
    "english": "pen",
    "german": "Füller",
    "sentence": "I have blue, green and red pens.",
    "sentence_de": "Ich habe blaue, grüne und rote Füller.",
    "target": "pens",
    "category": "school"
  },
  {
    "id": 45,
    "english": "pencil",
    "german": "Bleistift; Buntstift",
    "sentence": "Where are my pencils?",
    "sentence_de": "Wo sind meine Bleistifte?",
    "target": "pencils",
    "category": "school"
  },
  {
    "id": 46,
    "english": "pencil case",
    "german": "Federmäppchen; Mäppchen",
    "sentence": "My pencil case is green.",
    "sentence_de": "Mein Mäppchen ist grün.",
    "target": "pencil case",
    "category": "school"
  },
  {
    "id": 47,
    "english": "rubber",
    "german": "Radiergummi",
    "sentence": "I can see two rubbers in the picture.",
    "sentence_de": "Ich kann zwei Radiergummis auf dem Bild sehen.",
    "target": "rubbers",
    "category": "school"
  },
  {
    "id": 48,
    "english": "ruler",
    "german": "Lineal",
    "sentence": "My ruler is in my pencil case.",
    "sentence_de": "Mein Lineal ist in meinem Mäppchen.",
    "target": "ruler",
    "category": "school"
  },
  {
    "id": 49,
    "english": "schoolbag",
    "german": "Schultasche",
    "sentence": "My exercise book is in my schoolbag.",
    "sentence_de": "Mein Übungsheft ist in meiner Schultasche.",
    "target": "schoolbag",
    "category": "school"
  },
  {
    "id": 50,
    "english": "book",
    "german": "Buch",
    "sentence": "Look at this picture in my book.",
    "sentence_de": "Schau dir dieses Bild in meinem Buch an.",
    "target": "book",
    "category": "school"
  },
  {
    "id": 51,
    "english": "year",
    "german": "Jahr; Schuljahr",
    "sentence": "This is my first year at Thomas Tallis.",
    "sentence_de": "Das ist mein erstes Jahr an der Thomas Tallis Schule.",
    "target": "year",
    "category": "grammar"
  },
  {
    "id": 52,
    "english": "to look at",
    "german": "anschauen; ansehen",
    "sentence": "Look at this picture in my book.",
    "sentence_de": "Schau dir dieses Bild in meinem Buch an.",
    "target": "Look at",
    "category": "actions"
  },
  {
    "id": 53,
    "english": "us",
    "german": "uns",
    "sentence": "Can you hear us?",
    "sentence_de": "Kannst du uns hören?",
    "target": "us",
    "category": "grammar"
  },
  {
    "id": 54,
    "english": "to look",
    "german": "schauen; sehen; aussehen",
    "sentence": "Where’s my ruler? – Look in your pencil case.",
    "sentence_de": "Wo ist mein Lineal? – Schau in deinem Mäppchen nach.",
    "target": "Look",
    "category": "actions"
  },
  {
    "id": 55,
    "english": "over there",
    "german": "da drüben; dort drüben; nach dort drüben",
    "sentence": "Your school things are over there.",
    "sentence_de": "Deine Schulsachen sind da drüben.",
    "target": "over there",
    "category": "grammar"
  },
  {
    "id": 56,
    "english": "nervous",
    "german": "nervös; aufgeregt",
    "sentence": "I’m nervous.",
    "sentence_de": "Ich bin nervös.",
    "target": "nervous",
    "category": "descriptions"
  },
  {
    "id": 57,
    "english": "Don’t worry!",
    "german": "Keine Sorge!",
    "sentence": "It’s OK. Don’t worry!",
    "sentence_de": "Es ist in Ordnung. Keine Sorge!",
    "target": "Don’t worry!",
    "category": "phrases"
  },
  {
    "id": 58,
    "english": "to sit",
    "german": "sitzen",
    "sentence": "Where can we sit? – Let’s sit here, OK?",
    "sentence_de": "Wo können wir sitzen? – Lass uns hier sitzen, okay?",
    "target": "sit",
    "category": "actions"
  },
  {
    "id": 59,
    "english": "together",
    "german": "zusammen; miteinander; gemeinsam",
    "sentence": "Let’s go to school together.",
    "sentence_de": "Lass uns zusammen zur Schule gehen.",
    "target": "together",
    "category": "grammar"
  },
  {
    "id": 60,
    "english": "sports ground",
    "german": "Sportplatz",
    "sentence": "Let’s play football on the sports ground.",
    "sentence_de": "Lass uns Fußball auf dem Sportplatz spielen.",
    "target": "sports ground",
    "category": "grammar"
  },
  {
    "id": 61,
    "english": "why",
    "german": "warum",
    "sentence": "Why is Sherlock at school?",
    "sentence_de": "Warum ist Sherlock in der Schule?",
    "target": "Why",
    "category": "grammar"
  },
  {
    "id": 62,
    "english": "Mrs",
    "german": "Frau (Anrede)",
    "sentence": "Mrs Wilson is our new English teacher.",
    "sentence_de": "Frau Wilson ist unsere neue Englischlehrerin.",
    "target": "Mrs",
    "category": "school"
  },
  {
    "id": 63,
    "english": "teacher",
    "german": "Lehrer/-in",
    "sentence": "The teachers at TTS are great.",
    "sentence_de": "Die Lehrer an der TTS sind toll.",
    "target": "teachers",
    "category": "school"
  },
  {
    "id": 64,
    "english": "please",
    "german": "bitte",
    "sentence": "Can we sit together, please?",
    "sentence_de": "Können wir bitte zusammen sitzen?",
    "target": "please",
    "category": "grammar"
  },
  {
    "id": 65,
    "english": "to take",
    "german": "nehmen; mitnehmen; wegnehmen; bringen; mitbringen",
    "sentence": "Ryan can’t take Sherlock to school.",
    "sentence_de": "Ryan kann Sherlock nicht mit in die Schule nehmen.",
    "target": "take",
    "category": "actions"
  },
  {
    "id": 66,
    "english": "home",
    "german": "nach Hause",
    "sentence": "Let’s go home.",
    "sentence_de": "Lass uns nach Hause gehen.",
    "target": "home",
    "category": "grammar"
  },
  {
    "id": 67,
    "english": "crazy",
    "german": "verrückt",
    "sentence": "Sherlock, why are you at school?! You’re crazy, go home!",
    "sentence_de": "Sherlock, warum bist du in der Schule?! Du bist verrückt, geh nach Hause!",
    "target": "crazy",
    "category": "descriptions"
  },
  {
    "id": 68,
    "english": "Look!",
    "german": "Schau/Schaut mal!",
    "sentence": "Look! It’s Sherlock!",
    "sentence_de": "Schau mal! Es ist Sherlock!",
    "target": "Look!",
    "category": "phrases"
  },
  {
    "id": 69,
    "english": "That’s … (= that is)",
    "german": "Das ist …",
    "sentence": "That’s my friend Ryan over there.",
    "sentence_de": "Das da drüben ist mein Freund Ryan.",
    "target": "That’s",
    "category": "grammar"
  },
  {
    "id": 70,
    "english": "in front of",
    "german": "vor",
    "sentence": "Look, it’s Sherlock, in front of the school!",
    "sentence_de": "Schau, da ist Sherlock vor der Schule!",
    "target": "in front of",
    "category": "grammar"
  },
  {
    "id": 71,
    "english": "happy",
    "german": "glücklich; froh; fröhlich",
    "sentence": "Sherlock is a happy dog.",
    "sentence_de": "Sherlock ist ein fröhlicher Hund.",
    "target": "happy",
    "category": "descriptions"
  },
  {
    "id": 72,
    "english": "to think",
    "german": "denken; nachdenken; glauben; finden; meinen",
    "sentence": "I think Sherlock is bored. Let’s play with him.",
    "sentence_de": "Ich glaube, Sherlock ist gelangweilt. Lass uns mit ihm spielen.",
    "target": "think",
    "category": "actions"
  },
  {
    "id": 73,
    "english": "angry",
    "german": "wütend; zornig; verärgert; böse",
    "sentence": "The teacher is angry.",
    "sentence_de": "Der Lehrer ist wütend.",
    "target": "angry",
    "category": "descriptions"
  },
  {
    "id": 74,
    "english": "surprised",
    "german": "überrascht",
    "sentence": "The friends are surprised to see Sherlock at school.",
    "sentence_de": "Die Freunde sind überrascht, Sherlock in der Schule zu sehen.",
    "target": "surprised",
    "category": "grammar"
  },
  {
    "id": 75,
    "english": "sad",
    "german": "traurig",
    "sentence": "Why are you sad? – Don’t worry!",
    "sentence_de": "Warum bist du traurig? – Keine Sorge!",
    "target": "sad",
    "category": "descriptions"
  },
  {
    "id": 76,
    "english": "uniform",
    "german": "Uniform",
    "sentence": "The uniforms at Thomas Tallis School are grey and blue.",
    "sentence_de": "Die Uniformen an der Thomas Tallis Schule sind grau und blau.",
    "target": "uniforms",
    "category": "school"
  },
  {
    "id": 77,
    "english": "boring",
    "german": "langweilig",
    "sentence": "School can be boring.",
    "sentence_de": "Schule kann langweilig sein.",
    "target": "boring",
    "category": "descriptions"
  },
  {
    "id": 78,
    "english": "ugly",
    "german": "hässlich",
    "sentence": "That photo is ugly! Take a new photo, please.",
    "sentence_de": "Das Foto ist hässlich! Mach bitte ein neues Foto.",
    "target": "ugly",
    "category": "descriptions"
  },
  {
    "id": 79,
    "english": "silly",
    "german": "dumm; doof; albern",
    "sentence": "That’s a silly game! Let’s play a new game.",
    "sentence_de": "Das ist ein albernes Spiel! Lass uns ein neues Spiel spielen.",
    "target": "silly",
    "category": "descriptions"
  },
  {
    "id": 80,
    "english": "to look for",
    "german": "suchen nach",
    "sentence": "Let’s look for Sherlock.",
    "sentence_de": "Lass uns nach Sherlock suchen.",
    "target": "look for",
    "category": "actions"
  },
  {
    "id": 81,
    "english": "no",
    "german": "kein/-e",
    "sentence": "No cats in my bedroom!",
    "sentence_de": "Keine Katzen in meinem Schlafzimmer!",
    "target": "No",
    "category": "phrases"
  },
  {
    "id": 82,
    "english": "today",
    "german": "heute",
    "sentence": "Today is the first day of school.",
    "sentence_de": "Heute ist der erste Schultag.",
    "target": "Today",
    "category": "grammar"
  },
  {
    "id": 83,
    "english": "bedroom",
    "german": "Schlafzimmer",
    "sentence": "The walls in my bedroom are green.",
    "sentence_de": "Die Wände in meinem Schlafzimmer sind grün.",
    "target": "bedroom",
    "category": "family_friends"
  },
  {
    "id": 84,
    "english": "under",
    "german": "unter",
    "sentence": "Sherlock, why are you under my bed?",
    "sentence_de": "Sherlock, warum bist du unter meinem Bett?",
    "target": "under",
    "category": "grammar"
  },
  {
    "id": 85,
    "english": "bed",
    "german": "Bett",
    "sentence": "That’s Sherlock’s bed, not Ryan’s.",
    "sentence_de": "Das ist Sherlocks Bett, nicht Ryans.",
    "target": "bed",
    "category": "family_friends"
  },
  {
    "id": 86,
    "english": "Good morning.",
    "german": "Guten Morgen.",
    "sentence": "Good morning, Mrs Wilson.",
    "sentence_de": "Guten Morgen, Frau Wilson.",
    "target": "Good morning",
    "category": "descriptions"
  },
  {
    "id": 87,
    "english": "tutor",
    "german": "Klassenlehrer/-in",
    "sentence": "Mr Evans is my tutor.",
    "sentence_de": "Herr Evans ist mein Klassenlehrer.",
    "target": "tutor",
    "category": "school"
  },
  {
    "id": 88,
    "english": "no",
    "german": "nein",
    "sentence": "Are you ten? – No, I’m not. I’m eleven.",
    "sentence_de": "Bist du zehn? – Nein, bin ich nicht. Ich bin elf.",
    "target": "No",
    "category": "phrases"
  },
  {
    "id": 89,
    "english": "not",
    "german": "nicht",
    "sentence": "I’m not ten, I’m eleven!",
    "sentence_de": "Ich bin nicht zehn, ich bin elf!",
    "target": "not",
    "category": "phrases"
  },
  {
    "id": 90,
    "english": "friendly",
    "german": "freundlich; nett",
    "sentence": "Mrs Wilson is friendly.",
    "sentence_de": "Frau Wilson ist freundlich.",
    "target": "friendly",
    "category": "descriptions"
  },
  {
    "id": 91,
    "english": "to help",
    "german": "helfen",
    "sentence": "I can’t do this. Can you help me, please?",
    "sentence_de": "Ich kann das nicht. Kannst du mir bitte helfen?",
    "target": "help",
    "category": "actions"
  },
  {
    "id": 92,
    "english": "question",
    "german": "Frage",
    "sentence": "Question: How old are you?",
    "sentence_de": "Frage: Wie alt bist du?",
    "target": "Question",
    "category": "grammar"
  },
  {
    "id": 93,
    "english": "planner",
    "german": "Handbuch; Kalender",
    "sentence": "Write your homework in your planner.",
    "sentence_de": "Schreib deine Hausaufgaben in dein Handbuch.",
    "target": "planner",
    "category": "school"
  },
  {
    "id": 94,
    "english": "timetable",
    "german": "Stundenplan; Fahrplan",
    "sentence": "A timetable shows you what lessons you have, and when.",
    "sentence_de": "Ein Stundenplan zeigt dir, welche Stunden du hast und wann.",
    "target": "timetable",
    "category": "school"
  },
  {
    "id": 95,
    "english": "map",
    "german": "Stadtplan; Landkarte",
    "sentence": "Look at the map in your book.",
    "sentence_de": "Schau auf die Karte in deinem Buch.",
    "target": "map",
    "category": "grammar"
  },
  {
    "id": 96,
    "english": "rule",
    "german": "Regel",
    "sentence": "You can read the rules in the planner.",
    "sentence_de": "Du kannst die Regeln im Handbuch lesen.",
    "target": "rules",
    "category": "grammar"
  },
  {
    "id": 97,
    "english": "Don’t be late for school.",
    "german": "Komm(t) nicht zu spät zur Schule.",
    "sentence": "Come on, don’t be late for school!",
    "sentence_de": "Komm schon, komm nicht zu spät zur Schule!",
    "target": "Don’t be late for school",
    "category": "phrases"
  },
  {
    "id": 98,
    "english": "lesson",
    "german": "Unterrichtsstunde; Schulstunde; Unterricht",
    "sentence": "What’s your favourite lesson?",
    "sentence_de": "Was ist dein Lieblingsfach?",
    "target": "lesson",
    "category": "school"
  },
  {
    "id": 99,
    "english": "strict",
    "german": "streng; strikt",
    "sentence": "The school rules are strict.",
    "sentence_de": "Die Schulregeln sind streng.",
    "target": "strict",
    "category": "descriptions"
  },
  {
    "id": 100,
    "english": "library",
    "german": "Bibliothek; Bücherei",
    "sentence": "We can read books in the school library.",
    "sentence_de": "Wir können Bücher in der Schulbibliothek lesen.",
    "target": "library",
    "category": "school"
  },
  {
    "id": 101,
    "english": "an",
    "german": "ein/-e",
    "sentence": "Sherlock is an English dog.",
    "sentence_de": "Sherlock ist ein englischer Hund.",
    "target": "an",
    "category": "grammar"
  },
  {
    "id": 102,
    "english": "assembly",
    "german": "Versammlung; Morgenappell",
    "sentence": "The students meet in the assembly hall.",
    "sentence_de": "Die Schüler treffen sich im Versammlungssaal.",
    "target": "assembly",
    "category": "school"
  },
  {
    "id": 103,
    "english": "hall",
    "german": "Halle; Saal",
    "sentence": "Let’s go to the assembly hall.",
    "sentence_de": "Lass uns in den Versammlungssaal gehen.",
    "target": "hall",
    "category": "grammar"
  },
  {
    "id": 104,
    "english": "gym(nasium)",
    "german": "Turnhalle",
    "sentence": "We have sports in the gym.",
    "sentence_de": "Wir haben Sport in der Turnhalle.",
    "target": "gym",
    "category": "school"
  },
  {
    "id": 105,
    "english": "recording studio",
    "german": "Aufnahmestudio; Tonstudio",
    "sentence": "You can record songs in the recording studio.",
    "sentence_de": "Du kannst Lieder im Tonstudio aufnehmen.",
    "target": "recording studio",
    "category": "school"
  },
  {
    "id": 106,
    "english": "to show",
    "german": "zeigen",
    "sentence": "Show me your new skates.",
    "sentence_de": "Zeig mir deine neuen Rollschuhe.",
    "target": "Show",
    "category": "actions"
  },
  {
    "id": 107,
    "english": "tour",
    "german": "Tour; Fahrt; Rundgang",
    "sentence": "Let’s take a tour of TTS.",
    "sentence_de": "Lass uns einen Rundgang durch die Schule machen.",
    "target": "tour",
    "category": "grammar"
  },
  {
    "id": 108,
    "english": "to have lunch",
    "german": "zu Mittag essen",
    "sentence": "Can we have lunch?",
    "sentence_de": "Können wir zu Mittag essen?",
    "target": "have lunch",
    "category": "actions"
  },
  {
    "id": 109,
    "english": "cafeteria",
    "german": "Cafeteria",
    "sentence": "Lunch at school is in the cafeteria.",
    "sentence_de": "Mittagessen in der Schule gibt es in der Cafeteria.",
    "target": "cafeteria",
    "category": "grammar"
  },
  {
    "id": 110,
    "english": "Excuse me …",
    "german": "Entschuldigung!; Entschuldigen Sie!",
    "sentence": "Excuse me, where is the cafeteria?",
    "sentence_de": "Entschuldigung, wo ist die Cafeteria?",
    "target": "Excuse me",
    "category": "phrases"
  },
  {
    "id": 111,
    "english": "art",
    "german": "Kunst; Kunstunterricht",
    "sentence": "My favourite lesson is art.",
    "sentence_de": "Mein Lieblingsfach ist Kunst.",
    "target": "art",
    "category": "school"
  },
  {
    "id": 112,
    "english": "word",
    "german": "Wort",
    "sentence": "‘Dog’ is the English word for ‘Hund’.",
    "sentence_de": "„Dog“ ist das englische Wort für „Hund“.",
    "target": "word",
    "category": "grammar"
  },
  {
    "id": 113,
    "english": "place",
    "german": "Ort; Stelle; Platz",
    "sentence": "Greenwich is a great place to live.",
    "sentence_de": "Greenwich ist ein toller Ort zum Leben.",
    "target": "place",
    "category": "grammar"
  },
  {
    "id": 114,
    "english": "people",
    "german": "Leute; Menschen",
    "sentence": "Sshhh! People are in the library.",
    "sentence_de": "Pst! Leute sind in der Bibliothek.",
    "target": "People",
    "category": "family_friends"
  },
  {
    "id": 115,
    "english": "nice",
    "german": "schön; nett; lieb",
    "sentence": "You’re a nice dog, Sherlock!",
    "sentence_de": "Du bist ein lieber Hund, Sherlock!",
    "target": "nice",
    "category": "descriptions"
  },
  {
    "id": 116,
    "english": "there is/are",
    "german": "da ist/sind; es gibt",
    "sentence": "Look, there’s a dog. And there are two cats.",
    "sentence_de": "Schau, da ist ein Hund. Und da sind zwei Katzen.",
    "target": "there’s",
    "category": "grammar"
  },
  {
    "id": 117,
    "english": "class",
    "german": "Klasse; Schulklasse",
    "sentence": "This is my new class. The students are nice.",
    "sentence_de": "Das ist meine neue Klasse. Die Schüler sind nett.",
    "target": "class",
    "category": "school"
  },
  {
    "id": 118,
    "english": "media centre",
    "german": "Medienzentrum",
    "sentence": "We use computers in the media centre.",
    "sentence_de": "Wir benutzen Computer im Medienzentrum.",
    "target": "media centre",
    "category": "school"
  },
  {
    "id": 119,
    "english": "table",
    "german": "Tisch",
    "sentence": "Can you see a table in the picture?",
    "sentence_de": "Kannst du einen Tisch auf dem Bild sehen?",
    "target": "table",
    "category": "grammar"
  },
  {
    "id": 120,
    "english": "headphones",
    "german": "Kopfhörer",
    "sentence": "Put on your headphones to listen.",
    "sentence_de": "Setz deine Kopfhörer auf, um zuzuhören.",
    "target": "headphones",
    "category": "school"
  },
  {
    "id": 121,
    "english": "to use",
    "german": "benutzen; verwenden; gebrauchen",
    "sentence": "Can I use your red pen, please?",
    "sentence_de": "Kann ich bitte deinen roten Füller benutzen?",
    "target": "use",
    "category": "actions"
  },
  {
    "id": 122,
    "english": "break",
    "german": "Pause",
    "sentence": "After the first two lessons there’s a break.",
    "sentence_de": "Nach den ersten zwei Stunden gibt es eine Pause.",
    "target": "break",
    "category": "grammar"
  },
  {
    "id": 123,
    "english": "power socket",
    "german": "Steckdose",
    "sentence": "Plug your phone into the power socket.",
    "sentence_de": "Steck dein Handy in die Steckdose.",
    "target": "power socket",
    "category": "school"
  },
  {
    "id": 124,
    "english": "reading corner",
    "german": "Leseecke",
    "sentence": "Sit in the reading corner with a book.",
    "sentence_de": "Setz dich mit einem Buch in die Leseecke.",
    "target": "reading corner",
    "category": "school"
  },
  {
    "id": 125,
    "english": "(news)paper",
    "german": "Zeitung",
    "sentence": "Look at that funny photo in the newspaper!",
    "sentence_de": "Schau dir dieses lustige Foto in der Zeitung an!",
    "target": "newspaper",
    "category": "grammar"
  },
  {
    "id": 126,
    "english": "magazine",
    "german": "Zeitschrift",
    "sentence": "I like football magazines.",
    "sentence_de": "Ich mag Fußballzeitschriften.",
    "target": "magazines",
    "category": "grammar"
  },
  {
    "id": 127,
    "english": "to find",
    "german": "finden; herausfinden",
    "sentence": "I can’t find the recording studio. Where is it?",
    "sentence_de": "Ich kann das Tonstudio nicht finden. Wo ist es?",
    "target": "find",
    "category": "actions"
  },
  {
    "id": 128,
    "english": "man / men",
    "german": "Mann / Männer",
    "sentence": "The man in the photo is my dad.",
    "sentence_de": "Der Mann auf dem Foto ist mein Papa.",
    "target": "man",
    "category": "family_friends"
  },
  {
    "id": 129,
    "english": "behind",
    "german": "hinter",
    "sentence": "The library is behind the hall.",
    "sentence_de": "Die Bibliothek ist hinter der Halle.",
    "target": "behind",
    "category": "grammar"
  },
  {
    "id": 130,
    "english": "information desk",
    "german": "Infotheke",
    "sentence": "Do you have information about Greenwich?",
    "sentence_de": "Haben Sie Informationen über Greenwich?",
    "target": "information",
    "category": "school"
  },
  {
    "id": 131,
    "english": "noticeboard",
    "german": "schwarzes Brett",
    "sentence": "What information is there on the noticeboard? I can’t see it from here.",
    "sentence_de": "Welche Information steht am schwarzen Brett? Ich kann es von hier aus nicht sehen.",
    "target": "noticeboard",
    "category": "school"
  },
  {
    "id": 132,
    "english": "next to",
    "german": "neben",
    "sentence": "I like this picture! That’s my best friend next to me.",
    "sentence_de": "Ich mag dieses Bild! Das ist mein bester Freund neben mir.",
    "target": "next to",
    "category": "grammar"
  },
  {
    "id": 133,
    "english": "door",
    "german": "Tür",
    "sentence": "That’s his house – with the green door.",
    "sentence_de": "Das ist sein Haus – mit der grünen Tür.",
    "target": "door",
    "category": "grammar"
  },
  {
    "id": 134,
    "english": "wall",
    "german": "Wand; Mauer",
    "sentence": "What colour are the walls in your room?",
    "sentence_de": "Welche Farbe haben die Wände in deinem Zimmer?",
    "target": "walls",
    "category": "grammar"
  },
  {
    "id": 135,
    "english": "chair",
    "german": "Stuhl",
    "sentence": "There are two chairs in my room.",
    "sentence_de": "In meinem Zimmer gibt es zwei Stühle.",
    "target": "chairs",
    "category": "grammar"
  },
  {
    "id": 136,
    "english": "clock",
    "german": "Uhr",
    "sentence": "Look at the clock! We’re late for school!",
    "sentence_de": "Schau auf die Uhr! Wir kommen zu spät zur Schule!",
    "target": "clock",
    "category": "grammar"
  },
  {
    "id": 137,
    "english": "desk",
    "german": "Schreibtisch",
    "sentence": "In the classroom there are 20 desks for 20 students.",
    "sentence_de": "Im Klassenzimmer stehen 20 Tische für 20 Schüler.",
    "target": "desks",
    "category": "school"
  },
  {
    "id": 138,
    "english": "room",
    "german": "Zimmer; Raum",
    "sentence": "What colour is your room?",
    "sentence_de": "Welche Farbe hat dein Zimmer?",
    "target": "room",
    "category": "grammar"
  },
  {
    "id": 139,
    "english": "to say",
    "german": "sagen; aufsagen; sprechen",
    "sentence": "Can you say the alphabet?",
    "sentence_de": "Kannst du das Alphabet aufsagen?",
    "target": "say",
    "category": "actions"
  },
  {
    "id": 140,
    "english": "there",
    "german": "da; dort; dahin; dorthin",
    "sentence": "Look there!",
    "sentence_de": "Schau dort hin!",
    "target": "there",
    "category": "grammar"
  },
  {
    "id": 141,
    "english": "student",
    "german": "Schüler/-in; Student/-in",
    "sentence": "Ryan, Ruby, Karam and Lily are students at TTS.",
    "sentence_de": "Ryan, Ruby, Karam und Lily sind Schüler an der TTS.",
    "target": "students",
    "category": "school"
  },
  {
    "id": 142,
    "english": "to want (to)",
    "german": "wollen; mögen",
    "sentence": "I want to play a game.",
    "sentence_de": "Ich will ein Spiel spielen.",
    "target": "want to",
    "category": "actions"
  },
  {
    "id": 143,
    "english": "drink",
    "german": "Getränk",
    "sentence": "Where’s your drink? – It’s in my schoolbag.",
    "sentence_de": "Wo ist dein Getränk? – Es ist in meiner Schultasche.",
    "target": "drink",
    "category": "family_friends"
  },
  {
    "id": 144,
    "english": "classroom",
    "german": "Klassenzimmer",
    "sentence": "Our classroom has twenty desks.",
    "sentence_de": "Unser Klassenzimmer hat zwanzig Tische.",
    "target": "classroom",
    "category": "school"
  },
  {
    "id": 145,
    "english": "my",
    "german": "mein/-e",
    "sentence": "This is my dog Sherlock.",
    "sentence_de": "Das ist mein Hund Sherlock.",
    "target": "my",
    "category": "grammar"
  },
  {
    "id": 146,
    "english": "your",
    "german": "dein/-e",
    "sentence": "Where is your schoolbag?",
    "sentence_de": "Wo ist deine Schultasche?",
    "target": "your",
    "category": "grammar"
  },
  {
    "id": 147,
    "english": "his",
    "german": "sein/-e",
    "sentence": "Ryan is looking for his pencil.",
    "sentence_de": "Ryan sucht nach seinem Bleistift.",
    "target": "his",
    "category": "grammar"
  },
  {
    "id": 148,
    "english": "her",
    "german": "ihr/-e",
    "sentence": "Ruby loves her pet cat.",
    "sentence_de": "Ruby liebt ihre Haustier-Katze.",
    "target": "her",
    "category": "grammar"
  },
  {
    "id": 149,
    "english": "its",
    "german": "sein/-e",
    "sentence": "The dog is in its bed.",
    "sentence_de": "Der Hund ist in seinem Bett.",
    "target": "its",
    "category": "grammar"
  },
  {
    "id": 150,
    "english": "our",
    "german": "unser/-e",
    "sentence": "Our homework today is easy.",
    "sentence_de": "Unsere Hausaufgabe heute ist einfach.",
    "target": "Our",
    "category": "grammar"
  },
  {
    "id": 151,
    "english": "your",
    "german": "euer/eure; Ihr/-e",
    "sentence": "Where is your schoolbag?",
    "sentence_de": "Wo ist deine Schultasche?",
    "target": "your",
    "category": "grammar"
  },
  {
    "id": 152,
    "english": "their",
    "german": "ihr/-e",
    "sentence": "The students like their new teacher.",
    "sentence_de": "Die Schüler mögen ihren neuen Lehrer.",
    "target": "their",
    "category": "grammar"
  },
  {
    "id": 153,
    "english": "What’s wrong?",
    "german": "Was ist los?; Was stimmt nicht?",
    "sentence": "What’s wrong? Why are you sad?",
    "sentence_de": "Was ist los? Warum bist du traurig?",
    "target": "What’s wrong?",
    "category": "phrases"
  },
  {
    "id": 154,
    "english": "scary",
    "german": "unheimlich; gruselig; beängstigend",
    "sentence": "That old dark house is scary!",
    "sentence_de": "Dieses alte dunkle Haus ist unheimlich!",
    "target": "scary",
    "category": "descriptions"
  },
  {
    "id": 155,
    "english": "everything",
    "german": "alles",
    "sentence": "Don’t worry. Everything is OK.",
    "sentence_de": "Keine Sorge. Alles ist in Ordnung.",
    "target": "Everything",
    "category": "grammar"
  },
  {
    "id": 156,
    "english": "mum",
    "german": "Mama",
    "sentence": "Where is your mum, Lily?",
    "sentence_de": "Wo ist deine Mama, Lily?",
    "target": "mum",
    "category": "family_friends"
  },
  {
    "id": 157,
    "english": "parents",
    "german": "Eltern",
    "sentence": "Ryan’s parents are at home.",
    "sentence_de": "Ryans Eltern sind zu Hause.",
    "target": "parents",
    "category": "family_friends"
  },
  {
    "id": 158,
    "english": "divorced",
    "german": "geschieden",
    "sentence": "His parents are divorced.",
    "sentence_de": "Seine Eltern sind geschieden.",
    "target": "divorced",
    "category": "family_friends"
  },
  {
    "id": 159,
    "english": "alone",
    "german": "allein; ohne fremde Hilfe",
    "sentence": "Look! I can ride my bike alone.",
    "sentence_de": "Schau! Ich kann alleine Fahrrad fahren.",
    "target": "alone",
    "category": "grammar"
  },
  {
    "id": 160,
    "english": "easy",
    "german": "einfach; leicht",
    "sentence": "This English exercise is easy.",
    "sentence_de": "Diese Englisch-Übung ist einfach.",
    "target": "easy",
    "category": "descriptions"
  },
  {
    "id": 161,
    "english": "after",
    "german": "nach (zeitlich)",
    "sentence": "Let’s go to the park after school.",
    "sentence_de": "Lass uns nach der Schule in den Park gehen.",
    "target": "after",
    "category": "grammar"
  },
  {
    "id": 162,
    "english": "dad",
    "german": "Papa",
    "sentence": "My dad is from Poland.",
    "sentence_de": "Mein Papa kommt aus Polen.",
    "target": "dad",
    "category": "family_friends"
  },
  {
    "id": 163,
    "english": "to be right",
    "german": "recht haben",
    "sentence": "Greenwich is in London. – You’re right.",
    "sentence_de": "Greenwich liegt in London. – Du hast recht.",
    "target": "right",
    "category": "actions"
  }
];
if (typeof module !== "undefined" && module.exports) { module.exports = { VOCABULARY_DATA }; }
