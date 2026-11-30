import json, re

with open('english/mati_5_1/vocabulary.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

SENTENCE_DE_MAP = {
    "Cooking is great!": "Kochen ist toll!",
    "Netball is a girls’ game at British schools.": "Netball ist ein Mädchenspiel an britischen Schulen.",
    "Karam is from Egypt. He’s eleven.": "Karam kommt aus Ägypten. Er ist elf.",
    "Ryan and Sherlock are good friends.": "Ryan und Sherlock sind gute Freunde.",
    "Ryan and Ruby are brother and sister.": "Ryan und Ruby sind Bruder und Schwester.",
    "Who is it? – It’s Lily!": "Wer ist es? – Es ist Lily!",
    "“My favourite colour is blue.” – Is it Ruby or Ryan?": "„Meine Lieblingsfarbe ist Blau.“ – Ist es Ruby oder Ryan?",
    "Cooking and taking photos are two great hobbies.": "Kochen und Fotografieren sind zwei tolle Hobbys.",
    "I’m from Leipzig. You too?": "Ich komme aus Leipzig. Du auch?",
    "Let’s watch videos.": "Lass uns Videos ansehen.",
    "You’re my best friend.": "Du bist mein bester Freund.",
    "It’s my turn.": "Ich bin dran.",
    "I can draw a cat.": "Ich kann eine Katze zeichnen.",
    "You draw a picture.": "Du zeichnest ein Bild.",
    "Sherlock is a pet.": "Sherlock ist ein Haustier.",
    "We can play my new game.": "Wir können mein neues Spiel spielen.",
    "Can you sing?": "Kannst du singen?",
    "You can ride a bike or a horse.": "Du kannst Fahrrad oder ein Pferd reiten.",
    "I like dancing.": "Ich tanze gerne.",
    "Sherlock lives at Ruby and Ryan’s house.": "Sherlock lebt bei Ruby und Ryan zu Hause.",
    "Karam’s house is in Greenwich.": "Karams Haus ist in Greenwich.",
    "I’m bored.": "Ich bin gelangweilt.",
    "Let’s play in the park!": "Lass uns im Park spielen!",
    "I live in Greenwich now and I go to a new school.": "Ich lebe jetzt in Greenwich und gehe auf eine neue Schule.",
    "How are you? – I’m OK.": "Wie geht es dir? – Mir geht es gut.",
    "I’m fine.": "Mir geht es gut.",
    "Thanks for the photos.": "Danke für die Fotos.",
    "This is my dog.": "Das ist mein Hund.",
    "Ruby is my friend. She is eleven.": "Ruby ist meine Freundin. Sie ist elf.",
    "This is my house. I live here.": "Das ist mein Haus. Ich wohne hier.",
    "Today is Friday. Tomorrow is Saturday.": "Heute ist Freitag. Morgen ist Samstag.",
    "Are you from Greenwich? – Yes, you too?": "Kommst du aus Greenwich? – Ja, du auch?",
    "Come on! I’m bored, let’s go!": "Komm schon! Mir ist langweilig, lass uns gehen!",
    "Can you come to my house tomorrow?": "Kannst du morgen zu mir nach Hause kommen?",
    "It’s time for school, let’s go.": "Es ist Zeit für die Schule, lass uns gehen.",
    "The friends like ice cream.": "Die Freunde mögen Eis.",
    "I can’t sing. Can you?": "Ich kann nicht singen. Kannst du es?",
    "Can you see me?": "Kannst du mich sehen?",
    "The exercise books are blue and orange.": "Die Übungshefte sind blau und orange.",
    "I have two markers.": "Ich habe zwei Leuchtstifte.",
    "I have blue, green and red pens.": "Ich habe blaue, grüne und rote Füller.",
    "Where are my pencils?": "Wo sind meine Bleistifte?",
    "My pencil case is green.": "Mein Mäppchen ist grün.",
    "I can see two rubbers in the picture.": "Ich kann zwei Radiergummis auf dem Bild sehen.",
    "My ruler is in my pencil case.": "Mein Lineal ist in meinem Mäppchen.",
    "My exercise book is in my schoolbag.": "Mein Übungsheft ist in meiner Schultasche.",
    "Look at this picture in my book.": "Schau dir dieses Bild in meinem Buch an.",
    "This is my first year at Thomas Tallis.": "Das ist mein erstes Jahr an der Thomas Tallis Schule.",
    "Can you hear us?": "Kannst du uns hören?",
    "Where’s my ruler? – Look in your pencil case.": "Wo ist mein Lineal? – Schau in deinem Mäppchen nach.",
    "Your school things are over there.": "Deine Schulsachen sind da drüben.",
    "I’m nervous.": "Ich bin nervös.",
    "It’s OK. Don’t worry!": "Es ist in Ordnung. Keine Sorge!",
    "Where can we sit? – Let’s sit here, OK?": "Wo können wir sitzen? – Lass uns hier sitzen, okay?",
    "Let’s go to school together.": "Lass uns zusammen zur Schule gehen.",
    "Let’s play football on the sports ground.": "Lass uns Fußball auf dem Sportplatz spielen.",
    "Why is Sherlock at school?": "Warum ist Sherlock in der Schule?",
    "The teachers at TTS are great.": "Die Lehrer an der TTS sind toll.",
    "Can we sit together, please?": "Können wir bitte zusammen sitzen?",
    "Ryan can’t take Sherlock to school.": "Ryan kann Sherlock nicht mit in die Schule nehmen.",
    "Let’s go home.": "Lass uns nach Hause gehen.",
    "Sherlock, why are you at school?! You’re crazy, go home!": "Sherlock, warum bist du in der Schule?! Du bist verrückt, geh nach Hause!",
    "Look! It’s Sherlock!": "Schau mal! Es ist Sherlock!",
    "That’s my friend Ryan over there.": "Das da drüben ist mein Freund Ryan.",
    "Look, it’s Sherlock, in front of the school!": "Schau, da ist Sherlock vor der Schule!",
    "Sherlock is a happy dog.": "Sherlock ist ein fröhlicher Hund.",
    "I think Sherlock is bored. Let’s play with him.": "Ich glaube, Sherlock ist gelangweilt. Lass uns mit ihm spielen.",
    "The teacher is angry.": "Der Lehrer ist wütend.",
    "The friends are surprised to see Sherlock at school.": "Die Freunde sind überrascht, Sherlock in der Schule zu sehen.",
    "Why are you sad? – Don’t worry!": "Warum bist du traurig? – Keine Sorge!",
    "The uniforms at Thomas Tallis School are grey and blue.": "Die Uniformen an der Thomas Tallis Schule sind grau und blau.",
    "School can be boring.": "Schule kann langweilig sein.",
    "That photo is ugly! Take a new photo, please.": "Das Foto ist hässlich! Mach bitte ein neues Foto.",
    "That’s a silly game! Let’s play a new game.": "Das ist ein albernes Spiel! Lass uns ein neues Spiel spielen.",
    "Let’s look for Sherlock.": "Lass uns nach Sherlock suchen.",
    "No cats in my bedroom!": "Keine Katzen in meinem Schlafzimmer!",
    "Today is the first day of school.": "Heute ist der erste Schultag.",
    "The walls in my bedroom are green.": "Die Wände in meinem Schlafzimmer sind grün.",
    "Sherlock, why are you under my bed?": "Sherlock, warum bist du unter meinem Bett?",
    "That’s Sherlock’s bed, not Ryan’s.": "Das ist Sherlocks Bett, nicht Ryans.",
    "Good morning, Mrs Wilson.": "Guten Morgen, Frau Wilson.",
    "Are you ten? – No, I’m not. I’m eleven.": "Bist du zehn? – Nein, bin ich nicht. Ich bin elf.",
    "I’m not ten, I’m eleven!": "Ich bin nicht zehn, ich bin elf!",
    "Mrs Wilson is friendly.": "Frau Wilson ist freundlich.",
    "I can’t do this. Can you help me, please?": "Ich kann das nicht. Kannst du mir bitte helfen?",
    "Question: How old are you?": "Frage: Wie alt bist du?",
    "A timetable shows you what lessons you have, and when.": "Ein Stundenplan zeigt dir, welche Stunden du hast und wann.",
    "Look at the map in your book.": "Schau auf die Karte in deinem Buch.",
    "You can read the rules in the planner.": "Du kannst die Regeln im Handbuch lesen.",
    "What’s your favourite lesson?": "Was ist dein Lieblingsfach?",
    "The school rules are strict.": "Die Schulregeln sind streng.",
    "Let’s go to the assembly hall.": "Lass uns in den Versammlungssaal gehen.",
    "Show me your new skates.": "Zeig mir deine neuen Rollschuhe.",
    "Let’s take a tour of TTS.": "Lass uns einen Rundgang durch die Schule machen.",
    "Can we have lunch?": "Können wir zu Mittag essen?",
    "Lunch at school is in the cafeteria.": "Mittagessen in der Schule gibt es in der Cafeteria.",
    "My favourite lesson is art.": "Mein Lieblingsfach ist Kunst.",
    "‘Dog’ is the English word for ‘Hund’.": "„Dog“ ist das englische Wort für „Hund“.",
    "Sshhh! People are in the library.": "Pst! Leute sind in der Bibliothek.",
    "You’re a nice dog, Sherlock!": "Du bist ein lieber Hund, Sherlock!",
    "Look, there’s a dog. And there are two cats.": "Schau, da ist ein Hund. Und da sind zwei Katzen.",
    "This is my new class. The students are nice.": "Das ist meine neue Klasse. Die Schüler sind nett.",
    "Can you see a table in the picture?": "Kannst du einen Tisch auf dem Bild sehen?",
    "Can I use your red pen, please?": "Kann ich bitte deinen roten Füller benutzen?",
    "After the first two lessons there’s a break.": "Nach den ersten zwei Stunden gibt es eine Pause.",
    "Look at that funny photo in the newspaper!": "Schau dir dieses lustige Foto in der Zeitung an!",
    "I like football magazines.": "Ich mag Fußballzeitschriften.",
    "I can’t find the recording studio. Where is it?": "Ich kann das Tonstudio nicht finden. Wo ist es?",
    "The man in the photo is my dad.": "Der Mann auf dem Foto ist mein Papa.",
    "The library is behind the hall.": "Die Bibliothek ist hinter der Halle.",
    "Do you have information about Greenwich?": "Haben Sie Informationen über Greenwich?",
    "What information is there on the noticeboard? I can’t see it from here.": "Welche Information steht am schwarzen Brett? Ich kann es von hier aus nicht sehen.",
    "I like this picture! That’s my best friend next to me.": "Ich mag dieses Bild! Das ist mein bester Freund neben mir.",
    "That’s his house – with the green door.": "Das ist sein Haus – mit der grünen Tür.",
    "What colour are the walls in your room?": "Welche Farbe haben die Wände in deinem Zimmer?",
    "There are two chairs in my room.": "In meinem Zimmer gibt es zwei Stühle.",
    "Look at the clock! We’re late for school!": "Schau auf die Uhr! Wir kommen zu spät zur Schule!",
    "In the classroom there are 20 desks for 20 students.": "Im Klassenzimmer stehen 20 Tische für 20 Schüler.",
    "What colour is your room?": "Welche Farbe hat dein Zimmer?",
    "Can you say the alphabet?": "Kannst du das Alphabet aufsagen?",
    "Look there!": "Schau dort hin!",
    "Ryan, Ruby, Karam and Lily are students at TTS.": "Ryan, Ruby, Karam und Lily sind Schüler an der TTS.",
    "I want to play a game.": "Ich will ein Spiel spielen.",
    "Where’s your drink? – It’s in my schoolbag.": "Wo ist dein Getränk? – Es ist in meiner Schultasche.",
    "Our homework today is easy.": "Unsere Hausaufgabe heute ist einfach.",
    "What’s wrong? Why are you sad?": "Was ist los? Warum bist du traurig?",
    "Don’t worry. Everything is OK.": "Keine Sorge. Alles ist in Ordnung.",
    "Where is your mum, Lily?": "Wo ist deine Mama, Lily?",
    "Look! I can ride my bike alone.": "Schau! Ich kann alleine Fahrrad fahren.",
    "Let’s go to the park after school.": "Lass uns nach der Schule in den Park gehen.",
    "My dad is from Poland.": "Mein Papa kommt aus Polen.",
    "Greenwich is in London. – You’re right.": "Greenwich liegt in London. – Du hast recht."
}

# 30 items without sentences
MANUAL_SENTENCES = {
    "to": ("Let’s go to school.", "Lass uns zur Schule gehen.", "to", "grammar"),
    "the first day of school": ("Today is the first day of school.", "Heute ist der erste Schultag.", "the first day of school", "school"),
    "thing": ("What is that thing on your desk?", "Was ist das für ein Ding auf deinem Schreibtisch?", "thing", "school"),
    "Mrs": ("Mrs Wilson is our new English teacher.", "Frau Wilson ist unsere neue Englischlehrerin.", "Mrs", "school"),
    "tutor": ("Mr Evans is my tutor.", "Herr Evans ist mein Klassenlehrer.", "tutor", "school"),
    "planner": ("Write your homework in your planner.", "Schreib deine Hausaufgaben in dein Handbuch.", "planner", "school"),
    "Don’t be late for school.": ("Come on, don’t be late for school!", "Komm schon, komm nicht zu spät zur Schule!", "Don’t be late for school", "phrases"),
    "library": ("We can read books in the school library.", "Wir können Bücher in der Schulbibliothek lesen.", "library", "school"),
    "an": ("Sherlock is an English dog.", "Sherlock ist ein englischer Hund.", "an", "grammar"),
    "assembly": ("The students meet in the assembly hall.", "Die Schüler treffen sich im Versammlungssaal.", "assembly", "school"),
    "gym(nasium)": ("We have sports in the gym.", "Wir haben Sport in der Turnhalle.", "gym", "school"),
    "recording studio": ("You can record songs in the recording studio.", "Du kannst Lieder im Tonstudio aufnehmen.", "recording studio", "school"),
    "Excuse me …": ("Excuse me, where is the cafeteria?", "Entschuldigung, wo ist die Cafeteria?", "Excuse me", "phrases"),
    "place": ("Greenwich is a great place to live.", "Greenwich ist ein toller Ort zum Leben.", "place", "grammar"),
    "media centre": ("We use computers in the media centre.", "Wir benutzen Computer im Medienzentrum.", "media centre", "school"),
    "headphones": ("Put on your headphones to listen.", "Setz deine Kopfhörer auf, um zuzuhören.", "headphones", "school"),
    "power socket": ("Plug your phone into the power socket.", "Steck dein Handy in die Steckdose.", "power socket", "school"),
    "reading corner": ("Sit in the reading corner with a book.", "Setz dich mit einem Buch in die Leseecke.", "reading corner", "school"),
    "classroom": ("Our classroom has twenty desks.", "Unser Klassenzimmer hat zwanzig Tische.", "classroom", "school"),
    "my": ("This is my dog Sherlock.", "Das ist mein Hund Sherlock.", "my", "grammar"),
    "your": ("Where is your schoolbag?", "Wo ist deine Schultasche?", "your", "grammar"),
    "his": ("Ryan is looking for his pencil.", "Ryan sucht nach seinem Bleistift.", "his", "grammar"),
    "her": ("Ruby loves her pet cat.", "Ruby liebt ihre Haustier-Katze.", "her", "grammar"),
    "its": ("The dog is in its bed.", "Der Hund ist in seinem Bett.", "its", "grammar"),
    "their": ("The students like their new teacher.", "Die Schüler mögen ihren neuen Lehrer.", "their", "grammar"),
    "scary": ("That old dark house is scary!", "Dieses alte dunkle Haus ist unheimlich!", "scary", "descriptions"),
    "parents": ("Ryan’s parents are at home.", "Ryans Eltern sind zu Hause.", "parents", "family_friends"),
    "divorced": ("His parents are divorced.", "Seine Eltern sind geschieden.", "divorced", "family_friends"),
    "easy": ("This English exercise is easy.", "Diese Englisch-Übung ist einfach.", "easy", "descriptions")
}

records = []
category_counts = {}

for idx, item in enumerate(items, 1):
    eng = item['english']
    ger = item['german']
    orig_sent = item.get('example_sentence')
    
    # Clean up multi-sentence examples or special notation
    if orig_sent:
        sent = orig_sent
        if ' / ' in sent:
            sent = sent.split(' / ')[0].strip()
        if 'sad ↔ happy' in sent:
            sent = "Why are you sad? – Don’t worry!"
        if 'behind ↔ in front of' in sent:
            sent = "The library is behind the hall."
    else:
        sent = None
        
    if eng in MANUAL_SENTENCES:
        s, s_de, tgt, cat = MANUAL_SENTENCES[eng]
        sent = s
        sent_de = s_de
        target = tgt
        category = cat
    else:
        sent_de = SENTENCE_DE_MAP.get(sent, "")
        if not sent_de:
            # fallback
            sent_de = f"({ger})"
            
        # Target determination
        base = re.sub(r'^(to\s+)', '', eng).strip()
        base = re.sub(r'\s*\(.*?\)', '', base).strip()
        base = base.split('/')[0].strip()
        base = base.split('–')[0].strip()
        base = base.split('…')[0].strip().rstrip('.')
        
        # Check in sentence
        m = re.search(re.escape(base), sent, re.IGNORECASE) if base else None
        if m:
            target = sent[m.start():m.end()]
        elif eng == "hobby / hobbies":
            target = "hobbies"
        elif eng == "to dance":
            target = "dancing"
        elif eng == "to be right":
            target = "right"
        elif eng == "information desk":
            target = "information"
        elif eng == "there is/are":
            target = "there’s"
        else:
            target = base
            
        # Category
        eng_l = eng.lower()
        ger_l = ger.lower()
        if eng_l.startswith("to ") or any(k in ger_l for k in ["tanzen", "singen", "gehen", "sehen", "beobachten", "zeichnen"]):
            category = "actions"
        elif any(k in eng_l for k in ["pen", "pencil", "ruler", "rubber", "book", "school", "marker", "desk", "class", "teacher", "lesson", "timetable", "uniform", "tutor", "library", "gym", "assembly", "studio", "corner", "noticeboard", "desk", "art", "student", "netball"]):
            category = "school"
        elif any(k in eng_l for k in ["happy", "sad", "angry", "nervous", "bored", "boring", "crazy", "ugly", "silly", "friendly", "strict", "nice", "scary", "easy", "good", "fine"]):
            category = "descriptions"
        elif any(k in eng_l for k in ["brother", "house", "bedroom", "bed", "mum", "dad", "parents", "pet", "horse", "people", "man", "ice cream", "drink"]):
            category = "family_friends"
        elif any(k in eng_l for k in ["?", "!", "let’s", "come on", "excuse", "thanks", "turn", "wrong", "yes", "no", "morning"]):
            category = "phrases"
        else:
            category = "grammar"
            
    category_counts[category] = category_counts.get(category, 0) + 1
    
    records.append({
        "id": idx,
        "english": eng,
        "german": ger,
        "sentence": sent,
        "sentence_de": sent_de,
        "target": target,
        "category": category
    })

print(f"Processed {len(records)} records.")
print("Categories:", category_counts)

# Verify all have valid targets in sentences
for r in records:
    if r['target'].lower() not in r['sentence'].lower():
        print(f"WARNING: ID {r['id']} target '{r['target']}' not in sentence: '{r['sentence']}'")

# Write vocabulary_enriched.json
with open('english/mati_5_1/vocabulary_enriched.json', 'w', encoding='utf-8') as f:
    json.dump(records, f, indent=2, ensure_ascii=False)

# Write vocabulary_data.js
with open('english/mati_5_1/vocabulary_data.js', 'w', encoding='utf-8') as f:
    f.write("// Kubi Kids School - Mati 5.1 English Vocabulary Dataset\n")
    f.write("// Derived from english/mati_5_1/vocabulary.json\n\n")
    f.write("const VOCABULARY_DATA = ")
    json.dump(records, f, indent=2, ensure_ascii=False)
    f.write(";\n\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { VOCABULARY_DATA };\n}\n")

print("Files vocabulary_enriched.json and vocabulary_data.js generated successfully.")
