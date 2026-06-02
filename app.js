// ─────────────────────────────────────────
// CONTENT DATABASE
// ─────────────────────────────────────────
const CHAPTERS = [
  {
    id: 1,
    titleDe: "Am Flughafen",
    titleEn: "At the Airport",
    cefr: "A1",
    sections: [
      {
        de: `<p>Lena Fischer sitzt im Flugzeug. Sie fliegt nach München. Das Flugzeug landet um 14 Uhr. Lena schaut aus dem Fenster. Sie sieht die Stadt. Sie sieht den Fluss. Sie sieht die Berge.</p>
<p>„Wir landen jetzt in München", sagt der Pilot. „Das Wetter ist schön. Es sind 22 Grad."</p>
<p>Lena lächelt. Sie ist müde, aber sie ist glücklich. Heute beginnt ein neues Leben.</p>`,
        en: `<p>Lena Fischer is sitting on the plane. She is flying to Munich. The plane lands at 2 o'clock. Lena looks out the window. She sees the city. She sees the river. She sees the mountains.</p>
<p>"We are landing in Munich now," says the pilot. "The weather is nice. It is 22 degrees."</p>
<p>Lena smiles. She is tired, but she is happy. Today a new life begins.</p>`,
        tip: {
          vocab: [
            { de: "das Flugzeug", en: "the airplane" },
            { de: "der Flughafen", en: "the airport" },
            { de: "landen", en: "to land" },
            { de: "das Fenster", en: "the window" },
            { de: "der Berg (-e)", en: "the mountain(s)" },
            { de: "müde", en: "tired" },
            { de: "glücklich", en: "happy" },
          ],
          grammar: {
            title: "sein — To Be (Present Tense)",
            text: `German's most important verb. It works like English "am/is/are" but the forms are different:<br><br>
<strong>ich bin</strong> — I am &nbsp;·&nbsp; <strong>du bist</strong> — you are &nbsp;·&nbsp; <strong>er/sie ist</strong> — he/she is<br>
<strong>wir sind</strong> — we are &nbsp;·&nbsp; <strong>sie sind</strong> — they are<br><br>
In the story: <em>Sie ist müde</em> (She is tired). <em>Sie ist glücklich</em> (She is happy). Notice German uses the same word <em>sie</em> for both "she" and "they" — context tells you which.`
          }
        }
      },
      {
        de: `<p>Lena steht am Gepäckband. Ihr Koffer ist groß und schwer. Sie wartet. Andere Passagiere warten auch.</p>
<p>Ein Mann steht neben ihr. Er hat einen roten Koffer. Er schaut Lena an.</p>
<p>„Entschuldigung", sagt er. „Ist das Ihr Koffer?"</p>
<p>„Nein", sagt Lena. „Mein Koffer ist blau. Mit einem Aufkleber — ein Känguru."</p>
<p>Der Mann lacht. „Aha! Australien?"</p>
<p>„Ja, genau. Ich komme aus Australien."</p>
<p>„Willkommen in München!", sagt er und lächelt.</p>`,
        en: `<p>Lena stands at the baggage carousel. Her suitcase is large and heavy. She waits. Other passengers wait too.</p>
<p>A man stands beside her. He has a red suitcase. He looks at Lena.</p>
<p>"Excuse me," he says. "Is that your suitcase?"</p>
<p>"No," says Lena. "My suitcase is blue. With a sticker — a kangaroo."</p>
<p>The man laughs. "Aha! Australia?"</p>
<p>"Yes, exactly. I come from Australia."</p>
<p>"Welcome to Munich!" he says and smiles.</p>`,
        tip: {
          vocab: [
            { de: "das Gepäck", en: "the luggage" },
            { de: "der Koffer", en: "the suitcase" },
            { de: "schwer", en: "heavy / difficult" },
            { de: "warten", en: "to wait" },
            { de: "Entschuldigung", en: "excuse me / sorry" },
            { de: "der Aufkleber", en: "the sticker" },
          ],
          grammar: {
            title: "Ihr vs. mein — Possessives",
            text: `German has different possessive words depending on whose it is:<br><br>
<strong>mein</strong> (my) &nbsp;·&nbsp; <strong>Ihr</strong> (your — formal) &nbsp;·&nbsp; <strong>sein</strong> (his) &nbsp;·&nbsp; <strong>ihr</strong> (her)<br><br>
Notice the capital <em>Ihr</em> in the story — that's the formal "your", used with strangers. A lowercase <em>ihr</em> means "her". German is very precise about this. When in doubt with a stranger, always use the formal <em>Sie</em> and <em>Ihr</em>.`
          },
          culture: {
            title: "Du vs. Sie",
            text: "Germans use two forms of 'you': <strong>du</strong> (informal, for friends, family, children) and <strong>Sie</strong> (formal, for strangers, colleagues, elders). Always start formal with a new German adult. They will tell you if it's okay to switch to <em>du</em> — this small invitation is actually a meaningful social gesture."
          }
        }
      },
      {
        de: `<p>Lena findet ihren Koffer. Sie geht zum Ausgang. Draußen ist es warm und sonnig. Viele Menschen stehen und warten. Lena sucht ein Taxi.</p>
<p>„Taxi?", fragt sie einen Mann mit einer gelben Weste.</p>
<p>„Ja, natürlich! Wohin möchten Sie?"</p>
<p>„Schwabing, bitte. Leopoldstraße 44."</p>
<p>„Kein Problem. Einsteigen, bitte!"</p>
<p>Im Taxi schaut Lena aus dem Fenster. Die Straßen sind sauber. Die Gebäude sind alt und schön. Lena denkt: Hier bin ich jetzt zu Hause.</p>`,
        en: `<p>Lena finds her suitcase. She goes to the exit. Outside it is warm and sunny. Many people stand and wait. Lena looks for a taxi.</p>
<p>"Taxi?" she asks a man with a yellow vest.</p>
<p>"Yes, of course! Where would you like to go?"</p>
<p>"Schwabing, please. Leopoldstraße 44."</p>
<p>"No problem. Get in, please!"</p>
<p>In the taxi Lena looks out the window. The streets are clean. The buildings are old and beautiful. Lena thinks: Here I am at home now.</p>`,
        tip: {
          vocab: [
            { de: "der Ausgang", en: "the exit" },
            { de: "draußen", en: "outside" },
            { de: "suchen", en: "to look for / to search" },
            { de: "wohin", en: "where to" },
            { de: "sauber", en: "clean" },
            { de: "das Gebäude", en: "the building" },
            { de: "zu Hause", en: "at home" },
          ],
          grammar: {
            title: "Verb-Second Word Order",
            text: `In German, the verb always sits in the <strong>second position</strong> of the sentence — no matter what comes first:<br><br>
<em>Lena findet ihren Koffer.</em> (subject first, verb second ✓)<br>
<em>Im Taxi schaut Lena aus dem Fenster.</em> (location first, then verb, then subject ✓)<br><br>
If you put the time, location, or another phrase first, the verb still stays second — and the subject moves to third. This feels unnatural at first but becomes instinctive quickly.`
          },
          culture: {
            title: "Munich's Schwabing",
            text: "Schwabing is one of Munich's most beloved neighbourhoods — historically the bohemian, artistic quarter, and still known today for its tree-lined streets, cafés, and university atmosphere. Leopoldstraße is its main boulevard. A great first address."
          }
        }
      }
    ]
  },

  {
    id: 2,
    titleDe: "Die Wohnung",
    titleEn: "The Flat",
    cefr: "A1",
    sections: [
      {
        de: `<p>Lenas Wohnung ist im dritten Stock. Sie hat zwei Zimmer, eine Küche und ein Bad. Das Wohnzimmer ist klein, aber hell. Es gibt viele Fenster.</p>
<p>Lena stellt ihren Koffer ab. Sie geht durch die Wohnung. Sie öffnet den Kühlschrank. Er ist leer.</p>
<p>„Natürlich", denkt sie. „Ich muss einkaufen gehen."</p>
<p>Sie schaut auf die Uhr. Es ist 16 Uhr. Der Supermarkt ist sicher noch offen.</p>`,
        en: `<p>Lena's flat is on the third floor. It has two rooms, a kitchen, and a bathroom. The living room is small, but bright. There are many windows.</p>
<p>Lena puts down her suitcase. She walks through the flat. She opens the fridge. It is empty.</p>
<p>"Of course," she thinks. "I have to go shopping."</p>
<p>She looks at the clock. It is 4 o'clock. The supermarket is certainly still open.</p>`,
        tip: {
          vocab: [
            { de: "die Wohnung", en: "the flat / apartment" },
            { de: "der Stock", en: "the floor (of a building)" },
            { de: "das Zimmer", en: "the room" },
            { de: "die Küche", en: "the kitchen" },
            { de: "das Bad", en: "the bathroom" },
            { de: "hell", en: "bright / light" },
            { de: "der Kühlschrank", en: "the fridge" },
            { de: "leer", en: "empty" },
          ],
          grammar: {
            title: "German Floor Numbers",
            text: `In German (and most of Europe), floors are counted differently:<br><br>
<strong>Erdgeschoss (EG)</strong> — Ground floor (what English calls "1st floor")<br>
<strong>1. Obergeschoss / erster Stock</strong> — 1st floor (= English "2nd floor")<br>
<strong>2. Stock</strong> — 2nd floor (= English "3rd floor")<br><br>
So Lena's <em>dritten Stock</em> is four flights up. This trips up English-speakers constantly — always clarify when arranging to meet someone.`
          }
        }
      },
      {
        de: `<p>Lena geht die Treppe hinunter. Unten im Haus trifft sie eine Frau. Die Frau ist etwa 60 Jahre alt. Sie hat graue Haare und trägt eine Schürze.</p>
<p>„Guten Tag! Sie sind die Neue, oder?", fragt die Frau.</p>
<p>„Ja, genau. Ich bin Lena Fischer."</p>
<p>„Sehr angenehm! Ich bin Frau Huber. Ich wohne im zweiten Stock. Wenn Sie Fragen haben — kommen Sie einfach!"</p>
<p>„Danke schön, Frau Huber. Das ist sehr nett."</p>
<p>Frau Huber lächelt. „Woher kommen Sie denn?"</p>
<p>„Aus Australien. Aus Melbourne."</p>
<p>„Oh! Das ist weit! Willkommen in unserem Haus!"</p>`,
        en: `<p>Lena goes down the stairs. Downstairs in the building she meets a woman. The woman is about 60 years old. She has grey hair and is wearing an apron.</p>
<p>"Good day! You are the new one, aren't you?" asks the woman.</p>
<p>"Yes, exactly. I am Lena Fischer."</p>
<p>"Very pleased to meet you! I am Frau Huber. I live on the second floor. If you have questions — just come!"</p>
<p>"Thank you very much, Frau Huber. That is very kind."</p>
<p>Frau Huber smiles. "Where do you come from then?"</p>
<p>"From Australia. From Melbourne."</p>
<p>"Oh! That is far! Welcome to our building!"</p>`,
        tip: {
          vocab: [
            { de: "die Treppe", en: "the stairs" },
            { de: "treffen", en: "to meet" },
            { de: "etwa", en: "about / approximately" },
            { de: "tragen", en: "to wear / to carry" },
            { de: "die Schürze", en: "the apron" },
            { de: "angenehm", en: "pleasant (in greetings: pleased to meet you)" },
            { de: "einfach", en: "simply / just / easy" },
          ],
          grammar: {
            title: "Addressing People: Herr & Frau",
            text: `In German, adults are addressed as <strong>Herr</strong> (Mr) or <strong>Frau</strong> (Mrs/Ms) followed by surname. There is no "Miss" — <em>Frau</em> covers all adult women regardless of marital status.<br><br>
Using someone's first name without being invited to is considered rude in German professional and civic contexts. Frau Huber introduces herself by surname — Lena correctly responds in kind and uses <em>Frau Huber</em> throughout.`
          },
          culture: {
            title: "Hausordnung — Building Rules",
            text: "German apartment buildings typically have a <strong>Hausordnung</strong> (house rules) — a posted list covering quiet hours (usually 10pm–7am and all day Sunday), rubbish sorting, stairwell cleaning rotas, and more. Meeting your neighbours early, as Lena does here, is genuinely useful. Frau Huber knows everything about how the building works."
          }
        }
      }
    ]
  },

  {
    id: 3,
    titleDe: "Im Supermarkt",
    titleEn: "At the Supermarket",
    cefr: "A1+",
    sections: [
      {
        de: `<p>Der Supermarkt heißt REWE und ist fünf Minuten zu Fuß. Lena nimmt eine Einkaufstasche und geht. Draußen ist es noch warm. Die Straße ist belebt. Menschen sitzen vor Cafés. Ein Radfahrer fährt vorbei.</p>
<p>Im Supermarkt ist es kühl. Lena nimmt einen Einkaufswagen. Sie schaut auf ihr Handy — sie hat eine Liste geschrieben.</p>
<p>Brot. Milch. Käse. Eier. Kaffee. Äpfel. Butter. Mineralwasser.</p>
<p>„Okay", denkt sie. „Das kann ich."</p>`,
        en: `<p>The supermarket is called REWE and is five minutes on foot. Lena takes a shopping bag and goes. Outside it is still warm. The street is lively. People sit in front of cafés. A cyclist rides past.</p>
<p>In the supermarket it is cool. Lena takes a trolley. She looks at her phone — she has written a list.</p>
<p>Bread. Milk. Cheese. Eggs. Coffee. Apples. Butter. Sparkling water.</p>
<p>"Okay," she thinks. "I can do this."</p>`,
        tip: {
          vocab: [
            { de: "zu Fuß", en: "on foot" },
            { de: "belebt", en: "lively / busy" },
            { de: "der Einkaufswagen", en: "the shopping trolley" },
            { de: "das Brot", en: "the bread" },
            { de: "die Milch", en: "the milk" },
            { de: "der Käse", en: "the cheese" },
            { de: "die Eier (pl.)", en: "the eggs" },
            { de: "das Mineralwasser", en: "the sparkling water" },
          ],
          grammar: {
            title: "Modal Verb: können (can / to be able to)",
            text: `Modal verbs change meaning, not action. <strong>können</strong> means "can" or "to be able to":<br><br>
<strong>ich kann</strong> — I can &nbsp;·&nbsp; <strong>du kannst</strong> — you can &nbsp;·&nbsp; <strong>er/sie kann</strong> — he/she can<br>
<strong>wir können</strong> — we can &nbsp;·&nbsp; <strong>sie können</strong> — they can<br><br>
Notice: <em>Das kann ich.</em> — "I can do that." In German the modal verb is in position 2, and the main verb goes to the end: <em>Ich kann das machen.</em> (I can do that.) This "verb bracket" is one of German's signature features.`
          },
          culture: {
            title: "Pfand — The Deposit System",
            text: "In German supermarkets, most plastic bottles and cans have a <strong>Pfand</strong> (deposit) of 25 cents added to the price. You return bottles to a machine at the entrance called a <strong>Leergutautomat</strong> and get a voucher to spend in the shop. Never throw these bottles away — it feels wrong to Germans and you're literally throwing away money."
          }
        }
      },
      {
        de: `<p>Lena findet alles — außer dem Kaffee. Sie sucht und sucht. Sie sieht Tee, Kakao, Säfte. Aber keinen Kaffee.</p>
<p>Sie fragt eine Mitarbeiterin: „Entschuldigung, wo finde ich Kaffee?"</p>
<p>„Kaffee? Das ist Gang sieben, links neben dem Zucker."</p>
<p>„Vielen Dank!"</p>
<p>Lena geht zu Gang sieben. Da ist er. Sie nimmt eine Packung Kaffee — Dallmayr Prodomo, ein Münchner Klassiker.</p>
<p>An der Kasse legt sie alles auf das Band. Die Kassiererin scannt die Artikel sehr schnell.</p>
<p>„Das macht 23 Euro 47."</p>
<p>Lena zahlt mit Karte. „Danke schön. Tschüss!"</p>
<p>„Tschüss!"</p>`,
        en: `<p>Lena finds everything — except the coffee. She searches and searches. She sees tea, cocoa, juices. But no coffee.</p>
<p>She asks a staff member: "Excuse me, where do I find coffee?"</p>
<p>"Coffee? That's aisle seven, on the left next to the sugar."</p>
<p>"Many thanks!"</p>
<p>Lena goes to aisle seven. There it is. She takes a packet of coffee — Dallmayr Prodomo, a Munich classic.</p>
<p>At the checkout she puts everything on the belt. The cashier scans the items very quickly.</p>
<p>"That's 23 euros 47."</p>
<p>Lena pays by card. "Thank you. Goodbye!"</p>
<p>"Goodbye!"</p>`,
        tip: {
          vocab: [
            { de: "außer (+ dative)", en: "except, apart from" },
            { de: "der Gang", en: "the aisle / corridor" },
            { de: "der Zucker", en: "the sugar" },
            { de: "die Kasse", en: "the checkout / till" },
            { de: "das Band", en: "the belt / conveyor" },
            { de: "zahlen", en: "to pay" },
            { de: "mit Karte", en: "by card" },
          ],
          grammar: {
            title: "kein — The Negating Article",
            text: `To say "no" or "not a/any" before a noun, use <strong>kein</strong> (not <em>nicht</em>):<br><br>
<em>Da ist kein Kaffee.</em> — There is no coffee.<br>
<em>Ich habe keinen Hunger.</em> — I have no appetite.<br>
<em>Er hat keine Zeit.</em> — He has no time.<br><br>
<strong>kein</strong> follows the same endings as <em>ein</em> — so it changes for gender and case. <em>Keinen</em> is accusative masculine (as in <em>keinen Kaffee</em>). For now, just notice the pattern.`
          },
          culture: {
            title: "Bagging Your Own Groceries",
            text: "German cashiers scan extremely fast — there is no bag packer. You are expected to bag your own items, quickly, without holding up the queue. Pro tip: let items pile up in the bagging area, then move away and bag after paying. Bringing your own bags (<strong>Taschen mitbringen</strong>) is the norm — plastic bags cost extra and are seen as mildly irresponsible."
          }
        }
      }
    ]
  },

  {
    id: 4,
    titleDe: "Der erste Morgen",
    titleEn: "The First Morning",
    cefr: "A1+",
    sections: [
      {
        de: `<p>Lena schläft tief und fest. Als sie aufwacht, ist es hell. Sie schaut auf ihr Handy: 8:43 Uhr. Sie hat gut geschlafen.</p>
<p>Sie steht auf und geht in die Küche. Sie macht Kaffee. Sie schneidet Brot und legt Butter und Käse darauf. Sie setzt sich ans Fenster.</p>
<p>Draußen ist München erwacht. Ein Bäcker trägt Körbe in sein Geschäft. Ein alter Mann geht langsam mit einem Hund. Zwei Frauen stehen und reden.</p>
<p>Lena trinkt ihren Kaffee. Er ist stark und gut. Sie denkt: Was mache ich heute?</p>
<p>Erstens: Sie muss zur Ausländerbehörde. Zweitens: Sie muss eine Bank finden. Drittens: Sie möchte die Stadt erkunden.</p>
<p>„Schritt für Schritt", sagt sie laut. „Schritt für Schritt."</p>`,
        en: `<p>Lena sleeps deeply and soundly. When she wakes up, it is light. She looks at her phone: 8:43. She slept well.</p>
<p>She gets up and goes to the kitchen. She makes coffee. She cuts bread and puts butter and cheese on it. She sits down at the window.</p>
<p>Outside Munich has woken up. A baker carries baskets into his shop. An old man walks slowly with a dog. Two women stand and talk.</p>
<p>Lena drinks her coffee. It is strong and good. She thinks: What do I do today?</p>
<p>Firstly: She has to go to the Foreigners' Office. Secondly: She has to find a bank. Thirdly: She would like to explore the city.</p>
<p>"Step by step," she says out loud. "Step by step."</p>`,
        tip: {
          vocab: [
            { de: "aufwachen", en: "to wake up (separable)" },
            { de: "aufstehen", en: "to get up (separable)" },
            { de: "schneiden", en: "to cut" },
            { de: "erwachen", en: "to awaken" },
            { de: "erkunden", en: "to explore" },
            { de: "erstens / zweitens / drittens", en: "firstly / secondly / thirdly" },
            { de: "laut", en: "loud / out loud" },
          ],
          grammar: {
            title: "Separable Verbs — aufwachen, aufstehen",
            text: `Some German verbs split in two when used in a sentence. The prefix detaches and moves to the end:<br><br>
<em>aufwachen</em> → <em>Sie <strong>wacht</strong> um 8 Uhr <strong>auf</strong>.</em> (She wakes up at 8 o'clock.)<br>
<em>aufstehen</em> → <em>Sie <strong>steht</strong> auf.</em> (She gets up.)<br><br>
Common separable prefixes: <strong>auf-</strong>, <strong>an-</strong>, <strong>ab-</strong>, <strong>ein-</strong>, <strong>mit-</strong>, <strong>zurück-</strong>. The infinitive is always written as one word, but in a sentence the prefix breaks off and waits at the end.`
          },
          culture: {
            title: "Die Ausländerbehörde",
            text: "The <strong>Ausländerbehörde</strong> (Foreigners' Registration Office) is one of the first real encounters with German bureaucracy. All non-EU citizens must register here to obtain a residence permit (<strong>Aufenthaltstitel</strong>). Book your appointment online well in advance — waiting times can be weeks. Bring every document you own, multiple copies, passport photos, and patience. Arriving early helps."
          }
        }
      }
    ]
  },

  {
    id: 5,
    titleDe: "Das Café",
    titleEn: "The Café",
    cefr: "A2",
    sections: [
      {
        de: `<p>Nach dem Amt geht Lena in ein Café. Sie braucht Pause. Das Café heißt „Blauer Mond" und liegt in einer kleinen Seitenstraße. Es sieht einladend aus — alte Holztische, Bücher im Regal, Pflanzen überall.</p>
<p>Sie setzt sich. Eine junge Frau mit kurzen Haaren kommt zum Tisch.</p>
<p>„Was darf ich Ihnen bringen?"</p>
<p>„Einen Cappuccino, bitte. Und — haben Sie Kuchen?"</p>
<p>„Ja, natürlich. Wir haben heute Apfelstrudel, Käsekuchen und Schokoladentorte."</p>
<p>Lena muss nicht lang überlegen. „Den Apfelstrudel, bitte."</p>
<p>„Gerne. Kommt sofort!"</p>`,
        en: `<p>After the office Lena goes to a café. She needs a break. The café is called "Blue Moon" and is located in a small side street. It looks inviting — old wooden tables, books on shelves, plants everywhere.</p>
<p>She sits down. A young woman with short hair comes to the table.</p>
<p>"What may I bring you?"</p>
<p>"A cappuccino, please. And — do you have cake?"</p>
<p>"Yes, of course. Today we have apple strudel, cheesecake, and chocolate torte."</p>
<p>Lena doesn't have to think long. "The apple strudel, please."</p>
<p>"With pleasure. Coming right away!"</p>`,
        tip: {
          vocab: [
            { de: "das Amt", en: "the office / authority" },
            { de: "die Pause", en: "the break" },
            { de: "die Seitenstraße", en: "the side street" },
            { de: "einladend", en: "inviting" },
            { de: "das Regal", en: "the shelf" },
            { de: "überlegen", en: "to think about / to consider" },
            { de: "sofort", en: "immediately / right away" },
          ],
          grammar: {
            title: "Dative Case with Prepositions — in, an, auf",
            text: `After certain prepositions, the article changes. <strong>in</strong> followed by a location uses dative:<br><br>
<em>in einer kleinen Seitenstraße</em> — in a small side street<br>
(<em>eine Seitenstraße</em> → <em>in <strong>einer</strong> Seitenstraße</em>)<br><br>
Key dative articles: <strong>dem</strong> (der/das words), <strong>der</strong> (die words), <strong>einem/einer</strong> (indefinite). This feels hard at first — don't try to memorise all cases at once. Just notice the pattern when you see it.`
          },
          culture: {
            title: "Kaffee und Kuchen",
            text: `The German tradition of <strong>Kaffee und Kuchen</strong> (coffee and cake) in the mid-afternoon — typically around 3–4pm — is genuinely practised, not just a cliché. It is a social ritual as much as a snack. Cafés expect you to sit, not rush. Asking for the bill will not be brought automatically — you must signal the waiter. Say <em>„Zahlen, bitte!"</em> or catch their eye.`
          }
        }
      },
      {
        de: `<p>Neben Lena sitzt ein Mann. Er liest eine Zeitung — die Süddeutsche Zeitung. Er ist vielleicht Mitte dreißig, trägt eine Brille und hat einen Bart.</p>
<p>Plötzlich schaut er auf. „Entschuldigung — darf ich fragen, woher Sie kommen? Ihr Akzent klingt interessant."</p>
<p>Lena lacht. „Aus Australien. Ich bin seit zwei Tagen hier."</p>
<p>„Wirklich? Und Sie wohnen jetzt in München?"</p>
<p>„Ja. Ich habe eine Wohnung in Schwabing. Ich beginne nächsten Monat mit der Arbeit — bei einem Architektur­büro."</p>
<p>„Oh, spannend! Ich bin übrigens Jonas. Jonas Meier."</p>
<p>„Lena Fischer. Schön, Sie kennenzulernen."</p>
<p>Jonas legt die Zeitung weg. „Haben Sie schon viel von der Stadt gesehen?"</p>
<p>„Noch nicht viel. Heute war ich nur beim Amt und jetzt hier."</p>
<p>„Dann muss ich Ihnen die Stadt zeigen!", sagt er und lächelt.</p>`,
        en: `<p>Next to Lena sits a man. He is reading a newspaper — the Süddeutsche Zeitung. He is perhaps in his mid-thirties, wears glasses and has a beard.</p>
<p>Suddenly he looks up. "Excuse me — may I ask where you are from? Your accent sounds interesting."</p>
<p>Lena laughs. "From Australia. I have been here for two days."</p>
<p>"Really? And you live in Munich now?"</p>
<p>"Yes. I have a flat in Schwabing. I start work next month — at an architecture firm."</p>
<p>"Oh, exciting! I am Jonas, by the way. Jonas Meier."</p>
<p>"Lena Fischer. Nice to meet you."</p>
<p>Jonas puts the newspaper down. "Have you already seen much of the city?"</p>
<p>"Not much yet. Today I was only at the office and now here."</p>
<p>"Then I must show you the city!" he says and smiles.</p>`,
        tip: {
          vocab: [
            { de: "die Zeitung", en: "the newspaper" },
            { de: "der Bart", en: "the beard" },
            { de: "der Akzent", en: "the accent" },
            { de: "klingen", en: "to sound" },
            { de: "seit (+ dative)", en: "since / for (with time)" },
            { de: "übrigens", en: "by the way" },
            { de: "kennenzulernen", en: "to get to know / to meet" },
          ],
          grammar: {
            title: "seit — Duration in the Present",
            text: `German uses <strong>seit + present tense</strong> where English uses "have been... for":<br><br>
<em>Ich bin seit zwei Tagen hier.</em> — I have been here for two days.<br>
<em>Er wohnt seit einem Jahr in Berlin.</em> — He has been living in Berlin for a year.<br><br>
The action started in the past and is still ongoing — German sees this as a present state, not a completed past event. <em>Seit</em> takes the dative case: <em>seit zwei <strong>Tagen</strong></em> (not <em>Tage</em>).`
          }
        }
      }
    ]
  }
];

// ─────────────────────────────────────────
// STATE
// ─────────────────────────────────────────
let state = {
  chapterIdx: 0,
  sectionIdx: 0,
  sectionsRevealed: 0,
  tipsShown: new Set()
};

function saveState() {
  localStorage.setItem('german_state', JSON.stringify({
    chapterIdx: state.chapterIdx,
    sectionIdx: state.sectionIdx,
    sectionsRevealed: state.sectionsRevealed,
    tipsShown: [...state.tipsShown]
  }));
}

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem('german_state') || 'null');
    if (s) {
      state.chapterIdx = s.chapterIdx ?? 0;
      state.sectionIdx = s.sectionIdx ?? 0;
      state.sectionsRevealed = s.sectionsRevealed ?? 0;
      state.tipsShown = new Set(s.tipsShown ?? []);
    }
  } catch(e) {}
}

function currentChapter() { return CHAPTERS[state.chapterIdx]; }
function currentSection() { return currentChapter().sections[state.sectionIdx]; }

// ─────────────────────────────────────────
// RENDER
// ─────────────────────────────────────────
function render() {
  const ch = currentChapter();
  const totalSections = ch.sections.length;
  const globalProgress = ((state.chapterIdx / CHAPTERS.length) + (state.sectionIdx / totalSections / CHAPTERS.length)) * 100;

  document.getElementById('progress-bar').style.width = globalProgress + '%';
  document.getElementById('cefr-label').textContent = ch.cefr;

  let html = '';

  // Chapter header
  html += `<div class="chapter-header">
    <div class="chapter-meta">Chapter ${ch.id} &nbsp;·&nbsp; ${ch.cefr}</div>
    <h1 class="chapter-title-de">${ch.titleDe}</h1>
    <div class="chapter-title-en">${ch.titleEn}</div>
  </div>`;

  // Render all revealed sections
  for (let i = 0; i <= state.sectionIdx; i++) {
    const sec = ch.sections[i];
    const sKey = `${state.chapterIdx}-${i}`;
    const tipShown = state.tipsShown.has(sKey);

    html += `<div class="story-section" id="section-${i}">`;

    // German text
    html += `<div class="german-text">${sec.de}</div>`;

    // Translation toggle
    html += `<button class="translation-toggle" id="trans-btn-${i}" onclick="toggleTranslation(${i})">Show translation</button>`;
    html += `<div class="english-text" id="trans-${i}">${sec.en}</div>`;

    // Show tip panel if this section's tip is revealed
    if (tipShown) {
      html += renderTipPanel(sec, sKey);
    }

    // Continue button or tip button
    if (i === state.sectionIdx) {
      if (!tipShown) {
        // Show "reveal tip" first
        html += `<button class="continue-btn" style="background:var(--gold);color:var(--charcoal)" onclick="revealTip('${sKey}')">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
          Vocabulary &amp; Tips
        </button>`;
      } else {
        // Show continue button
        const isLastSection = i === totalSections - 1;
        const isLastChapter = state.chapterIdx === CHAPTERS.length - 1;

        if (!isLastSection) {
          html += `<button class="continue-btn" onclick="nextSection()">
            Continue reading
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>`;
        } else if (!isLastChapter) {
          html += `<div class="section-divider"><span class="divider-dot">◆</span></div>`;
          html += `<button class="continue-btn" onclick="nextChapter()">
            Next chapter
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>`;
        } else {
          html += `<div class="section-divider"><span class="divider-dot">◆</span></div>`;
          html += `<p style="font-family:'Source Serif 4',serif;font-style:italic;color:var(--muted);margin:20px 0">More chapters coming soon…</p>`;
        }
      }
    }

    html += `</div>`;

    // Divider between sections
    if (i < state.sectionIdx) {
      html += `<div class="section-divider"><span class="divider-dot">◆</span></div>`;
    }
  }

  // Chapter navigation
  html += `<div class="chapter-nav">
    <button class="nav-btn" onclick="prevChapter()" ${state.chapterIdx === 0 ? 'disabled' : ''}>
      <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
      Previous
    </button>
    <span class="chapter-position">Chapter ${state.chapterIdx + 1} of ${CHAPTERS.length}</span>
    <button class="nav-btn" onclick="nextChapter()" ${state.chapterIdx === CHAPTERS.length - 1 ? 'disabled' : ''}>
      Next
      <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
    </button>
  </div>`;

  document.getElementById('chapter-content').innerHTML = html;
}

function renderTipPanel(sec, sKey) {
  const tip = sec.tip;
  let html = `<div class="tip-panel visible" id="tip-${sKey}">
    <div class="tip-panel-header">
      <svg class="tip-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
      <h3>Vocabulary &amp; Language Notes</h3>
    </div>
    <div class="tip-panel-body">`;

  if (tip.vocab && tip.vocab.length) {
    html += `<div class="vocab-grid">`;
    tip.vocab.forEach(v => {
      const [article, ...rest] = v.de.includes(' ') ? v.de.split(' ') : ['', v.de];
      const isArticle = ['der','die','das','die'].includes(article.toLowerCase());
      html += `<div class="vocab-item">
        <div class="vocab-de">${isArticle ? `<span class="vocab-article">${article}</span> ${rest.join(' ')}` : v.de}</div>
        <div class="vocab-en">${v.en}</div>
      </div>`;
    });
    html += `</div>`;
  }

  if (tip.grammar) {
    html += `<div class="grammar-note">
      <div class="grammar-note-label">Grammar — ${tip.grammar.title}</div>
      <div class="grammar-note-text">${tip.grammar.text}</div>
    </div>`;
  }

  if (tip.culture) {
    html += `<div class="culture-note">
      <div class="culture-note-label">Culture — ${tip.culture.title}</div>
      <div class="culture-note-text">${tip.culture.text}</div>
    </div>`;
  }

  html += `</div></div>`;
  return html;
}

// ─────────────────────────────────────────
// ACTIONS
// ─────────────────────────────────────────
function toggleTranslation(i) {
  const el = document.getElementById(`trans-${i}`);
  const btn = document.getElementById(`trans-btn-${i}`);
  const visible = el.classList.toggle('visible');
  btn.classList.toggle('active', visible);
  btn.textContent = visible ? 'Hide translation' : 'Show translation';
}

function revealTip(sKey) {
  state.tipsShown.add(sKey);
  saveState();
  render();
  setTimeout(() => {
    const el = document.getElementById(`tip-${sKey}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

function nextSection() {
  const ch = currentChapter();
  if (state.sectionIdx < ch.sections.length - 1) {
    state.sectionIdx++;
    state.sectionsRevealed++;
    saveState();
    render();
    setTimeout(() => {
      const el = document.getElementById(`section-${state.sectionIdx}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }
}

function nextChapter() {
  if (state.chapterIdx < CHAPTERS.length - 1) {
    state.chapterIdx++;
    state.sectionIdx = 0;
    state.sectionsRevealed = 0;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function prevChapter() {
  if (state.chapterIdx > 0) {
    state.chapterIdx--;
    state.sectionIdx = currentChapter().sections.length - 1;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function goToChapter(idx) {
  state.chapterIdx = idx;
  state.sectionIdx = 0;
  saveState();
  render();
  closeTOC();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─────────────────────────────────────────
// TABLE OF CONTENTS
// ─────────────────────────────────────────
function openTOC() {
  const list = document.getElementById('toc-list');
  list.innerHTML = CHAPTERS.map((ch, idx) => {
    const isCurrent = idx === state.chapterIdx;
    return `<button class="toc-item ${isCurrent ? 'current' : ''}" onclick="goToChapter(${idx})">
      <span class="toc-num">${ch.id}</span>
      <span class="toc-text">
        <div class="toc-title-de">${ch.titleDe}</div>
        <div class="toc-title-en">${ch.titleEn}</div>
      </span>
      <span class="toc-cefr">${ch.cefr}</span>
    </button>`;
  }).join('');
  document.getElementById('toc-overlay').classList.add('visible');
}

function closeTOC() {
  document.getElementById('toc-overlay').classList.remove('visible');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeTOC();
});

// ─────────────────────────────────────────
// INIT
// ─────────────────────────────────────────
loadState();
render();
