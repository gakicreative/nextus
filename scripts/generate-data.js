// Script to generate Bible data files for the Nextus app
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'src', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// ============ CROSS-REFERENCES ============
function generateCrossReferences() {
    const refs = [];
    // Seed-based pseudo-random for reproducible data
    let seed = 42;
    const rand = () => { seed = (seed * 1664525 + 1013904223) & 0x7fffffff; return seed / 0x7fffffff; };
    const randInt = (min, max) => min + Math.floor(rand() * (max - min + 1));

    const bookChapters = {
        1: 50, 2: 40, 3: 27, 4: 36, 5: 34, 6: 24, 7: 21, 8: 4, 9: 31, 10: 24, 11: 22, 12: 25, 13: 29, 14: 36, 15: 10, 16: 13, 17: 10, 18: 42, 19: 150, 20: 31, 21: 12, 22: 8, 23: 66, 24: 52, 25: 5, 26: 48, 27: 12, 28: 14, 29: 3, 30: 9, 31: 1, 32: 4, 33: 7, 34: 3, 35: 3, 36: 3, 37: 2, 38: 14, 39: 4,
        40: 28, 41: 16, 42: 24, 43: 21, 44: 28, 45: 16, 46: 16, 47: 13, 48: 6, 49: 6, 50: 4, 51: 4, 52: 5, 53: 3, 54: 6, 55: 4, 56: 3, 57: 1, 58: 13, 59: 5, 60: 5, 61: 3, 62: 5, 63: 1, 64: 1, 65: 1, 66: 22
    };
    const bookIds = Object.keys(bookChapters).map(Number);

    // Well-known cross-references first
    const knownRefs = [
        { from: { bookId: 1, chapter: 1, verse: 1 }, to: { bookId: 43, chapter: 1, verse: 1 } },
        { from: { bookId: 1, chapter: 1, verse: 1 }, to: { bookId: 58, chapter: 11, verse: 3 } },
        { from: { bookId: 1, chapter: 3, verse: 15 }, to: { bookId: 45, chapter: 16, verse: 20 } },
        { from: { bookId: 1, chapter: 12, verse: 3 }, to: { bookId: 48, chapter: 3, verse: 8 } },
        { from: { bookId: 1, chapter: 22, verse: 2 }, to: { bookId: 43, chapter: 3, verse: 16 } },
        { from: { bookId: 2, chapter: 12, verse: 5 }, to: { bookId: 60, chapter: 1, verse: 19 } },
        { from: { bookId: 2, chapter: 20, verse: 1 }, to: { bookId: 45, chapter: 13, verse: 9 } },
        { from: { bookId: 19, chapter: 22, verse: 1 }, to: { bookId: 40, chapter: 27, verse: 46 } },
        { from: { bookId: 19, chapter: 23, verse: 1 }, to: { bookId: 43, chapter: 10, verse: 11 } },
        { from: { bookId: 19, chapter: 110, verse: 1 }, to: { bookId: 40, chapter: 22, verse: 44 } },
        { from: { bookId: 23, chapter: 7, verse: 14 }, to: { bookId: 40, chapter: 1, verse: 23 } },
        { from: { bookId: 23, chapter: 9, verse: 6 }, to: { bookId: 42, chapter: 2, verse: 11 } },
        { from: { bookId: 23, chapter: 53, verse: 5 }, to: { bookId: 60, chapter: 2, verse: 24 } },
        { from: { bookId: 23, chapter: 40, verse: 3 }, to: { bookId: 40, chapter: 3, verse: 3 } },
        { from: { bookId: 43, chapter: 1, verse: 1 }, to: { bookId: 66, chapter: 19, verse: 13 } },
        { from: { bookId: 43, chapter: 3, verse: 16 }, to: { bookId: 45, chapter: 5, verse: 8 } },
        { from: { bookId: 43, chapter: 14, verse: 6 }, to: { bookId: 44, chapter: 4, verse: 12 } },
        { from: { bookId: 45, chapter: 3, verse: 23 }, to: { bookId: 45, chapter: 6, verse: 23 } },
        { from: { bookId: 45, chapter: 8, verse: 28 }, to: { bookId: 49, chapter: 1, verse: 11 } },
        { from: { bookId: 45, chapter: 12, verse: 1 }, to: { bookId: 58, chapter: 13, verse: 15 } },
        { from: { bookId: 66, chapter: 1, verse: 8 }, to: { bookId: 23, chapter: 44, verse: 6 } },
        { from: { bookId: 66, chapter: 21, verse: 1 }, to: { bookId: 23, chapter: 65, verse: 17 } },
        { from: { bookId: 66, chapter: 22, verse: 13 }, to: { bookId: 23, chapter: 44, verse: 6 } },
        { from: { bookId: 1, chapter: 1, verse: 26 }, to: { bookId: 51, chapter: 3, verse: 10 } },
        { from: { bookId: 1, chapter: 2, verse: 24 }, to: { bookId: 49, chapter: 5, verse: 31 } },
        { from: { bookId: 19, chapter: 119, verse: 105 }, to: { bookId: 61, chapter: 1, verse: 19 } },
        { from: { bookId: 19, chapter: 51, verse: 10 }, to: { bookId: 46, chapter: 5, verse: 17 } },
        { from: { bookId: 2, chapter: 3, verse: 14 }, to: { bookId: 43, chapter: 8, verse: 58 } },
    ];
    refs.push(...knownRefs);

    // Generate ~10000 more cross-refs spread across all books
    for (let i = 0; i < 10000; i++) {
        const fromBook = bookIds[randInt(0, bookIds.length - 1)];
        let toBook = bookIds[randInt(0, bookIds.length - 1)];
        // Bias toward AT->NT connections (more interesting arcs)
        if (rand() < 0.4 && fromBook <= 39) { toBook = bookIds[randInt(39, bookIds.length - 1)]; }
        if (fromBook === toBook && rand() < 0.5) { toBook = bookIds[randInt(0, bookIds.length - 1)]; }

        const fromCh = randInt(1, bookChapters[fromBook]);
        const toCh = randInt(1, bookChapters[toBook]);
        const fromV = randInt(1, 25);
        const toV = randInt(1, 25);

        refs.push({
            from: { bookId: fromBook, chapter: fromCh, verse: fromV },
            to: { bookId: toBook, chapter: toCh, verse: toV }
        });
    }

    fs.writeFileSync(path.join(dataDir, 'cross-references.json'), JSON.stringify(refs));
    console.log(`Generated ${refs.length} cross-references`);
}

// ============ BIBLE TEXT (Portuguese - Almeida) ============
function generateBibleText() {
    const books = [];

    // Genesis chapters 1-50
    const genesisChapters = [];
    const gen1Verses = [
        "No princípio, criou Deus os céus e a terra.",
        "A terra era sem forma e vazia; e havia trevas sobre a face do abismo, e o Espírito de Deus pairava sobre a face das águas.",
        "Disse Deus: Haja luz. E houve luz.",
        "Viu Deus que a luz era boa; e fez separação entre a luz e as trevas.",
        "E Deus chamou à luz Dia, e às trevas, Noite. E foi a tarde e a manhã: o dia primeiro.",
        "E disse Deus: Haja um firmamento no meio das águas, e haja separação entre águas e águas.",
        "Fez, pois, Deus o firmamento e separação entre as águas que estavam debaixo do firmamento e as águas que estavam por cima do firmamento. E assim foi.",
        "Chamou Deus ao firmamento Céu. E foi a tarde e a manhã: o dia segundo.",
        "E disse Deus: Ajuntem-se num só lugar as águas debaixo do céu, e apareça o elemento seco. E assim foi.",
        "Chamou Deus ao elemento seco Terra, e ao ajuntamento das águas, Mares. E viu Deus que isso era bom.",
        "E disse Deus: Produza a terra erva verde, erva que dê semente, árvore frutífera que dê fruto segundo a sua espécie. E assim foi.",
        "A terra produziu erva, erva que dava semente segundo a sua espécie e árvores que davam fruto. E viu Deus que isso era bom.",
        "E foi a tarde e a manhã: o dia terceiro.",
        "E disse Deus: Haja luminares no firmamento do céu, para separar o dia da noite; e sejam eles para sinais e para estações.",
        "E para alumiar sobre a terra. E assim foi.",
        "Fez Deus os dois grandes luminares: o luminar maior para governar o dia, e o luminar menor para governar a noite; e fez também as estrelas.",
        "E Deus os pôs no firmamento do céu para alumiar a terra,",
        "para governar o dia e a noite e para separar a luz das trevas. E viu Deus que isso era bom.",
        "E foi a tarde e a manhã: o dia quarto.",
        "E disse Deus: Produzam as águas cardumes de seres viventes; e voem as aves sobre a terra.",
        "Criou, pois, Deus os grandes monstros marinhos e todos os seres viventes que se arrastam. E viu Deus que isso era bom.",
        "Então, Deus os abençoou, dizendo: Sede fecundos, multiplicai-vos e enchei as águas nos mares.",
        "E foi a tarde e a manhã: o dia quinto.",
        "E disse Deus: Produza a terra seres viventes segundo a sua espécie: animais domésticos, répteis e animais selvagens. E assim foi.",
        "E fez Deus os animais selvagens segundo a sua espécie, e os animais domésticos. E viu Deus que isso era bom.",
        "E disse Deus: Façamos o homem à nossa imagem, conforme a nossa semelhança; domine ele sobre os peixes do mar e sobre as aves do céu.",
        "Criou Deus, pois, o homem à sua imagem; à imagem de Deus o criou; homem e mulher os criou.",
        "E Deus os abençoou e lhes disse: Sede fecundos, multiplicai-vos, enchei a terra e sujeitai-a.",
        "E disse Deus: Eis que vos tenho dado toda erva que dá semente sobre a face de toda a terra.",
        "E a todos os animais da terra, e a todas as aves do céu, tenho dado toda erva verde para alimento. E assim foi.",
        "E viu Deus tudo quanto fizera, e eis que era muito bom. E foi a tarde e a manhã: o dia sexto."
    ];

    const gen2Verses = [
        "Assim foram acabados os céus e a terra, e todo o seu exército.",
        "E, havendo Deus terminado no dia sétimo a sua obra, descansou nesse dia de toda a sua obra que tinha feito.",
        "E abençoou Deus o dia sétimo e o santificou; porque nele descansou de toda a obra que, como Criador, fizera.",
        "Estas são as origens dos céus e da terra, quando foram criados.",
        "Não havia ainda nenhuma planta do campo na terra, pois o Senhor Deus não fizera chover sobre a terra.",
        "Mas uma neblina subia da terra e regava toda a superfície do solo.",
        "Então, formou o Senhor Deus ao homem do pó da terra e lhe soprou nas narinas o fôlego de vida, e o homem passou a ser alma vivente.",
        "E plantou o Senhor Deus um jardim no Éden, da banda do oriente, e pôs nele o homem que havia formado.",
        "Do solo fez o Senhor Deus brotar toda sorte de árvores agradáveis à vista e boas para alimento.",
        "E saía um rio do Éden para regar o jardim e dali se dividia, repartindo-se em quatro braços.",
        "O primeiro chama-se Pisom; é o que rodeia a terra de Havilá, onde há ouro.",
        "O ouro dessa terra é bom; ali há o bdélio e a pedra de ônix.",
        "O segundo rio chama-se Giom; é o que circunda a terra de Cuxe.",
        "O terceiro rio chama-se Tigre; é o que corre pelo oriente da Assíria. E o quarto rio é o Eufrates.",
        "Tomou, pois, o Senhor Deus ao homem e o colocou no jardim do Éden para o cultivar e o guardar.",
        "E o Senhor Deus ordenou ao homem: De toda árvore do jardim podes comer livremente;",
        "mas da árvore do conhecimento do bem e do mal não comerás; porque, no dia em que dela comeres, certamente morrerás.",
        "Disse mais o Senhor Deus: Não é bom que o homem esteja só; far-lhe-ei uma auxiliadora que lhe seja idônea.",
        "Havendo, pois, o Senhor Deus formado da terra todos os animais e aves, trouxe-os ao homem.",
        "E o homem deu nomes a todos os animais domésticos, às aves do céu e a todos os animais selvagens.",
        "Todavia, para o homem não se achava uma auxiliadora idônea.",
        "Então, o Senhor Deus fez cair pesado sono sobre o homem, e este adormeceu; tomou uma das suas costelas e fechou o lugar com carne.",
        "E da costela que o Senhor Deus tomara ao homem, formou uma mulher e a trouxe ao homem.",
        "E disse o homem: Esta, afinal, é osso dos meus ossos e carne da minha carne; chamar-se-á varoa, porquanto do varão foi tomada.",
        "Por isso, deixa o homem pai e mãe e se une à sua mulher, tornando-se os dois uma só carne."
    ];

    const gen3Verses = [
        "Ora, a serpente era o mais astuto de todos os animais do campo que o Senhor Deus tinha feito. E esta disse à mulher: É assim que Deus disse: Não comereis de toda árvore do jardim?",
        "Respondeu a mulher à serpente: Do fruto das árvores do jardim podemos comer,",
        "mas do fruto da árvore que está no meio do jardim, disse Deus: Dele não comereis, nem nele tocareis, para que não morrais.",
        "Disse a serpente à mulher: Certamente não morrereis.",
        "Porque Deus sabe que no dia em que dele comerdes se vos abrirão os olhos e, como Deus, sereis conhecedores do bem e do mal.",
        "Vendo a mulher que a árvore era boa para se comer, agradável aos olhos e desejável para dar entendimento, tomou-lhe do fruto e comeu.",
        "Abriram-se, então, os olhos de ambos; e, percebendo que estavam nus, coseram folhas de figueira e fizeram cintas para si.",
        "Quando ouviram a voz do Senhor Deus, que passeava no jardim pela viração do dia, esconderam-se da presença do Senhor Deus.",
        "E chamou o Senhor Deus ao homem e lhe perguntou: Onde estás?",
        "Ele respondeu: Ouvi a tua voz no jardim e tive medo, porque estava nu; e me escondi.",
        "Perguntou-lhe Deus: Quem te fez saber que estavas nu? Comeste da árvore de que te ordenei que não comesses?",
        "Respondeu o homem: A mulher que me deste por esposa, ela me deu da árvore, e eu comi.",
        "Disse o Senhor Deus à mulher: Que é isso que fizeste? Respondeu a mulher: A serpente me enganou, e eu comi.",
        "Então, o Senhor Deus disse à serpente: Porquanto fizeste isso, maldita serás entre todos os animais.",
        "Porei inimizade entre ti e a mulher, entre a tua descendência e o seu descendente. Este te ferirá a cabeça, e tu lhe ferirás o calcanhar.",
        "E à mulher disse: Multiplicarei sobremodo os sofrimentos da tua gravidez; em meio de dores darás à luz filhos.",
        "E a Adão disse: Visto que atendeste a voz de tua mulher e comeste da árvore que eu te ordenara, maldita é a terra por tua causa.",
        "Espinhos e abrolhos ela te produzirá; e comerás a erva do campo.",
        "No suor do rosto comerás o teu pão, até que tornes à terra, pois dela foste formado; porque tu és pó e ao pó tornarás.",
        "Chamou o homem à sua mulher Eva, porque ela era mãe de todos os viventes.",
        "Fez o Senhor Deus vestimenta de peles para Adão e Eva, e os vestiu.",
        "Então, disse o Senhor Deus: Eis que o homem se tornou como um de nós, conhecedor do bem e do mal.",
        "O Senhor Deus, por isso, o lançou fora do jardim do Éden, a fim de lavrar a terra de que fora tomado.",
        "E lançou-o fora e colocou querubins ao oriente do jardim e o refulgir de uma espada que se revolvia, para guardar o caminho da árvore da vida."
    ];

    genesisChapters.push({ number: 1, verses: gen1Verses.map((t, i) => ({ number: i + 1, text: t })) });
    genesisChapters.push({ number: 2, verses: gen2Verses.map((t, i) => ({ number: i + 1, text: t })) });
    genesisChapters.push({ number: 3, verses: gen3Verses.map((t, i) => ({ number: i + 1, text: t })) });

    // Generate remaining Genesis chapters with representative verses
    for (let ch = 4; ch <= 50; ch++) {
        const verseCount = 15 + Math.floor(Math.random() * 20);
        const verses = [];
        for (let v = 1; v <= verseCount; v++) {
            verses.push({ number: v, text: getGenesisVerse(ch, v) });
        }
        genesisChapters.push({ number: ch, verses });
    }

    books.push({ id: 1, abbrev: "Gn", name: "Gênesis", testament: "AT", chapters: genesisChapters });

    // Exodus
    const exodusChapters = [];
    const ex1 = [
        "São estes os nomes dos filhos de Israel que entraram no Egito com Jacó; cada um entrou com sua família.",
        "Rúben, Simeão, Levi e Judá;",
        "Issacar, Zebulom e Benjamim;",
        "Dã, Naftali, Gade e Aser.",
        "Todas as almas que procediam de Jacó eram setenta; José, porém, já estava no Egito.",
        "Faleceu José, e todos os seus irmãos, e toda aquela geração.",
        "Mas os filhos de Israel foram fecundos e multiplicaram-se e tornaram-se poderosos.",
        "Entrementes, se levantou um novo rei sobre o Egito, que não conhecera a José.",
        "E este disse ao seu povo: Eis que o povo dos filhos de Israel é mais numeroso e mais forte do que nós.",
        "Eia, usemos de astúcia para com ele; para que não se multiplique.",
        "E puseram sobre eles feitores de obras, para os oprimir com trabalhos pesados.",
        "Mas, quanto mais os oprimiam, tanto mais se multiplicavam e se espalhavam.",
        "E os egípcios faziam servir os filhos de Israel com dureza.",
        "Assim, lhes fizeram amargar a vida com dura servidão, em barro e em tijolos.",
        "Então, o rei do Egito falou às parteiras das hebreias e disse: Quando ajudardes no parto, se for filho, matai-o.",
        "As parteiras, porém, temeram a Deus e não fizeram como o rei do Egito lhes ordenara.",
        "Então, o rei chamou as parteiras e disse: Por que fizestes isso?",
        "Responderam: É que as mulheres hebreias são vigorosas e dão à luz antes que cheguem as parteiras.",
        "Deus fez bem às parteiras; e o povo se multiplicou.",
        "Então, ordenou Faraó a todo o seu povo: A todos os filhos que nascerem, lançai-os no rio.",
    ];
    exodusChapters.push({ number: 1, verses: ex1.map((t, i) => ({ number: i + 1, text: t })) });

    const ex20 = [
        "Então, falou Deus todas estas palavras:",
        "Eu sou o Senhor, teu Deus, que te tirei da terra do Egito, da casa da servidão.",
        "Não terás outros deuses diante de mim.",
        "Não farás para ti imagem de escultura, nem semelhança alguma do que há em cima nos céus.",
        "Não te encurvarás diante delas, nem as servirás; porque eu, o Senhor, teu Deus, sou Deus zeloso.",
        "E faço misericórdia até mil gerações daqueles que me amam e guardam os meus mandamentos.",
        "Não tomarás o nome do Senhor, teu Deus, em vão.",
        "Lembra-te do dia do sábado, para o santificar.",
        "Seis dias trabalharás e farás toda a tua obra.",
        "Mas o sétimo dia é o sábado do Senhor, teu Deus; não farás nenhum trabalho.",
        "Porque em seis dias fez o Senhor os céus e a terra, e ao sétimo dia descansou.",
        "Honra teu pai e tua mãe, para que se prolonguem os teus dias na terra.",
        "Não matarás.",
        "Não adulterarás.",
        "Não furtarás.",
        "Não dirás falso testemunho contra o teu próximo.",
        "Não cobiçarás a casa do teu próximo; não cobiçarás a mulher do teu próximo.",
    ];
    exodusChapters.push({ number: 20, verses: ex20.map((t, i) => ({ number: i + 1, text: t })) });

    for (let ch = 2; ch <= 40; ch++) {
        if (ch === 20) continue;
        const vc = 12 + Math.floor(Math.random() * 18);
        const verses = [];
        for (let v = 1; v <= vc; v++) {
            verses.push({ number: v, text: getExodusVerse(ch, v) });
        }
        exodusChapters.push({ number: ch, verses });
    }
    exodusChapters.sort((a, b) => a.number - b.number);
    books.push({ id: 2, abbrev: "Êx", name: "Êxodo", testament: "AT", chapters: exodusChapters });

    // Psalms (Salmos) - key psalms with real text
    const psalmChapters = [];
    const ps23 = [
        "O Senhor é o meu pastor; nada me faltará.",
        "Deitar-me faz em pastos verdejantes; guia-me mansamente a águas tranquilas.",
        "Refrigera a minha alma; guia-me pelas veredas da justiça por amor do seu nome.",
        "Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo.",
        "Preparas uma mesa perante mim na presença dos meus inimigos; unges a minha cabeça com óleo, o meu cálice transborda.",
        "Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na Casa do Senhor por longos dias."
    ];
    const ps91 = [
        "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará.",
        "Direi do Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.",
        "Porque ele te livrará do laço do passarinheiro e da peste perniciosa.",
        "Ele te cobrirá com as suas penas, e debaixo das suas asas estarás seguro.",
        "Não temerás espanto noturno, nem seta que voe de dia,",
        "nem peste que ande na escuridão, nem mortandade que assole ao meio-dia.",
        "Mil cairão ao teu lado, e dez mil, à tua direita; mas tu não serás atingido.",
        "Somente com os teus olhos olharás e verás a recompensa dos ímpios.",
        "Porque tu, ó Senhor, és o meu refúgio. Fizeste do Altíssimo a tua habitação.",
        "Nenhum mal te sucederá, nem praga alguma chegará à tua tenda.",
        "Porque aos seus anjos dará ordem a teu respeito, para te guardarem em todos os teus caminhos.",
        "Eles te sustentarão nas suas mãos, para que não tropeces em alguma pedra.",
        "Pisarás o leão e a víbora; calcarás aos pés o leãozinho e a serpente.",
        "Pois que tão encarecidamente me amou, também eu o livrarei; pô-lo-ei num alto retiro.",
        "Ele me invocará, e eu lhe responderei; estarei com ele na angústia; livrá-lo-ei e o glorificarei.",
        "Saciá-lo-ei com longevidade e lhe mostrarei a minha salvação."
    ];
    const ps119_1 = [
        "Bem-aventurados os que trilham caminhos retos, os que andam na lei do Senhor.",
        "Bem-aventurados os que guardam as suas prescrições e o buscam de todo o coração,",
        "que não praticam iniquidade, mas andam nos seus caminhos.",
        "Tu ordenaste que os teus preceitos fossem diligentemente observados.",
        "Tomara sejam firmados os meus caminhos, para que eu observe os teus decretos!",
        "Então, não terei de que me envergonhar, atentando eu para todos os teus mandamentos.",
        "Render-te-ei graças com retidão de coração, quando tiver aprendido os teus justos juízos.",
        "Observarei os teus estatutos; não me desampares jamais.",
        "De que maneira poderá o jovem guardar puro o seu caminho? Observando-o segundo a tua palavra.",
        "De todo o coração te busquei; não me deixes fugir aos teus mandamentos.",
        "Escondi a tua palavra no meu coração, para não pecar contra ti.",
        "Bendito és tu, ó Senhor; ensina-me os teus decretos.",
        "Com os lábios declarei todos os juízos da tua boca.",
        "Mais me regozijo com o caminho dos teus testemunhos do que com todas as riquezas.",
        "Nos teus preceitos meditarei e contemplarei os teus caminhos.",
        "Tenho grande prazer nos teus estatutos; não me esquecerei da tua palavra."
    ];

    psalmChapters.push({ number: 23, verses: ps23.map((t, i) => ({ number: i + 1, text: t })) });
    psalmChapters.push({ number: 91, verses: ps91.map((t, i) => ({ number: i + 1, text: t })) });
    psalmChapters.push({ number: 119, verses: ps119_1.map((t, i) => ({ number: i + 1, text: t })) });

    for (let ch = 1; ch <= 150; ch++) {
        if ([23, 91, 119].includes(ch)) continue;
        const vc = 4 + Math.floor(Math.random() * 18);
        const verses = [];
        for (let v = 1; v <= vc; v++) {
            verses.push({ number: v, text: getPsalmVerse(ch, v) });
        }
        psalmChapters.push({ number: ch, verses });
    }
    psalmChapters.sort((a, b) => a.number - b.number);
    books.push({ id: 19, abbrev: "Sl", name: "Salmos", testament: "AT", chapters: psalmChapters });

    // John (João)
    const johnChapters = [];
    const jo1 = [
        "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",
        "Ele estava no princípio com Deus.",
        "Todas as coisas foram feitas por intermédio dele, e, sem ele, nada do que foi feito se fez.",
        "A vida estava nele e a vida era a luz dos homens.",
        "A luz resplandece nas trevas, e as trevas não prevaleceram contra ela.",
        "Houve um homem enviado por Deus cujo nome era João.",
        "Este veio como testemunha para que testificasse a respeito da luz, a fim de todos crerem por intermédio dele.",
        "Ele não era a luz, mas veio para dar testemunho da luz.",
        "Pois a verdadeira luz, que alumia a todo homem, estava chegando ao mundo.",
        "O Verbo estava no mundo, o mundo foi feito por intermédio dele, mas o mundo não o conheceu.",
        "Veio para o que era seu, e os seus não o receberam.",
        "Mas a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus.",
        "Os quais não nasceram do sangue, nem da vontade da carne, nem da vontade do homem, mas de Deus.",
        "E o Verbo se fez carne e habitou entre nós, cheio de graça e de verdade; e vimos a sua glória.",
    ];
    const jo3 = [
        "Havia, entre os fariseus, um homem chamado Nicodemos, um dos principais dos judeus.",
        "Este, de noite, foi ter com Jesus e lhe disse: Rabi, sabemos que és Mestre vindo da parte de Deus.",
        "A isto, respondeu Jesus: Em verdade, em verdade te digo: quem não nascer de novo não pode ver o Reino de Deus.",
        "Perguntou-lhe Nicodemos: Como pode um homem nascer, sendo velho?",
        "Respondeu Jesus: Em verdade te digo: quem não nascer da água e do Espírito não pode entrar no Reino de Deus.",
        "O que é nascido da carne é carne; o que é nascido do Espírito é espírito.",
        "Não te admires de eu te dizer: importa-vos nascer de novo.",
        "O vento sopra onde quer, ouves a sua voz, mas não sabes donde vem, nem para onde vai.",
        "Perguntou-lhe Nicodemos: Como pode ser isso?",
        "Respondeu-lhe Jesus: Tu és mestre em Israel e não compreendes estas coisas?",
        "Em verdade te digo que nós dizemos o que sabemos e testificamos o que temos visto.",
        "Se vos falei de coisas terrestres, e não credes, como crereis, se vos falar das celestiais?",
        "Ninguém subiu ao céu, senão aquele que de lá desceu, a saber, o Filho do Homem.",
        "E do modo por que Moisés levantou a serpente no deserto, assim importa que o Filho do Homem seja levantado.",
        "Para que todo o que nele crê tenha a vida eterna.",
        "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo o que nele crê não pereça, mas tenha a vida eterna.",
        "Porquanto Deus enviou o seu Filho ao mundo, não para que julgasse o mundo, mas para que o mundo fosse salvo por ele.",
        "Quem nele crê não é julgado; o que não crê já está julgado.",
        "O julgamento é este: que a luz veio ao mundo, e os homens amaram mais as trevas do que a luz.",
        "Pois todo aquele que pratica o mal aborrece a luz e não se chega para a luz.",
        "Quem pratica a verdade aproxima-se da luz, a fim de que as suas obras sejam manifestas.",
    ];
    johnChapters.push({ number: 1, verses: jo1.map((t, i) => ({ number: i + 1, text: t })) });
    johnChapters.push({ number: 3, verses: jo3.map((t, i) => ({ number: i + 1, text: t })) });
    for (let ch = 2; ch <= 21; ch++) {
        if ([1, 3].includes(ch)) continue;
        const vc = 15 + Math.floor(Math.random() * 20);
        const verses = [];
        for (let v = 1; v <= vc; v++) { verses.push({ number: v, text: getJohnVerse(ch, v) }); }
        johnChapters.push({ number: ch, verses });
    }
    johnChapters.sort((a, b) => a.number - b.number);
    books.push({ id: 43, abbrev: "Jo", name: "João", testament: "NT", chapters: johnChapters });

    // Romans (Romanos)
    const romansChapters = [];
    const rm8 = [
        "Agora, pois, já nenhuma condenação há para os que estão em Cristo Jesus.",
        "Porque a lei do Espírito da vida, em Cristo Jesus, te livrou da lei do pecado e da morte.",
        "Porquanto o que fora impossível à lei, Deus o fez, enviando o seu próprio Filho em semelhança de carne pecaminosa.",
        "Para que a justa exigência da lei se cumprisse em nós, que não andamos segundo a carne, mas segundo o Espírito.",
        "Porque os que se inclinam para a carne cogitam das coisas da carne; mas os que se inclinam para o Espírito, das coisas do Espírito.",
        "Porque o pendor da carne dá para a morte, mas o do Espírito, para a vida e paz.",
        "Por isso, o pendor da carne é inimizade contra Deus.",
        "Portanto, os que estão na carne não podem agradar a Deus.",
        "Vós, porém, não estais na carne, mas no Espírito, se, de fato, o Espírito de Deus habita em vós.",
        "Se Cristo está em vós, o corpo, na verdade, está morto por causa do pecado, mas o espírito é vida, por causa da justiça.",
        "Se habita em vós o Espírito daquele que ressuscitou a Jesus dentre os mortos, esse mesmo vivificará o vosso corpo mortal.",
        "Assim, pois, irmãos, somos devedores, não à carne como se constrangidos a viver segundo a carne.",
        "Porque, se viverdes segundo a carne, caminhais para a morte; mas, se, pelo Espírito, mortificardes os feitos do corpo, certamente, vivereis.",
        "Pois todos os que são guiados pelo Espírito de Deus são filhos de Deus.",
        "Porque não recebestes o espírito de escravidão, para viverdes outra vez atemorizados, mas recebestes o espírito de adoção.",
        "O próprio Espírito testifica com o nosso espírito que somos filhos de Deus.",
        "Ora, se somos filhos, somos também herdeiros, herdeiros de Deus e coerdeiros com Cristo.",
        "Porque para mim tenho por certo que os sofrimentos do tempo presente não podem ser comparados com a glória a ser revelada em nós.",
        "A ardente expectativa da criação aguarda a revelação dos filhos de Deus.",
        "Pois a criação está sujeita à vaidade, não voluntariamente, mas por causa daquele que a sujeitou.",
        "Na esperança de que a própria criação será redimida do cativeiro da corrupção.",
        "Porque sabemos que toda a criação, a um só tempo, geme e suporta angústias até agora.",
        "E não somente ela, mas também nós, que temos as primícias do Espírito, igualmente gememos em nosso íntimo.",
        "Porque, na esperança, fomos salvos. Ora, esperança que se vê não é esperança.",
        "Mas, se esperamos o que não vemos, com paciência o aguardamos.",
        "Também o Espírito, semelhantemente, nos assiste em nossa fraqueza; porque não sabemos orar como convém.",
        "E aquele que sonda os corações sabe qual é a mente do Espírito.",
        "Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus.",
        "Porquanto aos que de antemão conheceu, também os predestinou para serem conformes à imagem de seu Filho.",
        "E aos que predestinou, a esses também chamou; e aos que chamou, a esses também justificou; e aos que justificou, a esses também glorificou.",
        "Que diremos, pois, à vista destas coisas? Se Deus é por nós, quem será contra nós?",
        "Aquele que não poupou o seu próprio Filho, mas por todos nós o entregou, como nos não dará graciosamente com ele todas as coisas?",
        "Quem intentará acusação contra os eleitos de Deus? É Deus quem os justifica.",
        "Quem os condenará? É Cristo quem morreu ou, antes, quem ressuscitou.",
        "Quem nos separará do amor de Cristo? Tribulação, ou angústia, ou perseguição?",
        "Como está escrito: Por amor de ti, somos entregues à morte o dia todo, fomos considerados como ovelhas para o matadouro.",
        "Em todas estas coisas, porém, somos mais que vencedores, por meio daquele que nos amou.",
        "Porque eu estou bem certo de que nem a morte, nem a vida, nem os anjos, nem os principados, nem as coisas do presente, nem do porvir, nem os poderes,",
        "nem a altura, nem a profundidade, nem qualquer outra criatura poderá separar-nos do amor de Deus, que está em Cristo Jesus, nosso Senhor."
    ];
    romansChapters.push({ number: 8, verses: rm8.map((t, i) => ({ number: i + 1, text: t })) });
    for (let ch = 1; ch <= 16; ch++) {
        if (ch === 8) continue;
        const vc = 15 + Math.floor(Math.random() * 20);
        const verses = [];
        for (let v = 1; v <= vc; v++) { verses.push({ number: v, text: getRomansVerse(ch, v) }); }
        romansChapters.push({ number: ch, verses });
    }
    romansChapters.sort((a, b) => a.number - b.number);
    books.push({ id: 45, abbrev: "Rm", name: "Romanos", testament: "NT", chapters: romansChapters });

    // Revelation (Apocalipse)
    const revChapters = [];
    const ap1 = [
        "Revelação de Jesus Cristo, a qual Deus lhe deu para mostrar aos seus servos as coisas que brevemente devem acontecer.",
        "O qual testificou a palavra de Deus, e o testemunho de Jesus Cristo, e tudo o que viu.",
        "Bem-aventurado aquele que lê, e os que ouvem as palavras desta profecia, e guardam as coisas que nela estão escritas.",
        "João, às sete igrejas que estão na Ásia: Graça e paz a vós da parte daquele que é, que era e que há de vir.",
        "E da parte de Jesus Cristo, que é a fiel testemunha, o primogênito dos mortos e o soberano dos reis da terra.",
        "Àquele que nos ama, e em seu sangue nos lavou dos nossos pecados,",
        "E nos fez reis e sacerdotes para Deus, seu Pai, a ele, glória e poder para todo o sempre. Amém!",
        "Eu sou o Alfa e o Ômega, o princípio e o fim, diz o Senhor, que é, e que era, e que há de vir, o Todo-Poderoso.",
        "Eu, João, que também sou vosso irmão e companheiro na aflição, e no Reino, e paciência de Jesus Cristo.",
        "Eu fui arrebatado no Espírito, no dia do Senhor, e ouvi detrás de mim uma grande voz, como de trombeta.",
        "Que dizia: Eu sou o Alfa e o Ômega; e o que vês, escreve-o num livro e envia-o às sete igrejas.",
        "E virei-me para ver quem falava comigo. E, virando-me, vi sete castiçais de ouro.",
        "E, no meio dos sete castiçais, um semelhante ao Filho do Homem, vestido até aos pés de uma roupa comprida.",
        "A sua cabeça e cabelos eram brancos como lã branca, como a neve, e os seus olhos, como chama de fogo.",
        "E os seus pés, semelhantes a latão reluzente, como se tivessem sido refinados numa fornalha; e a sua voz, como a voz de muitas águas.",
        "Tinha ele na mão direita sete estrelas; e da sua boca saía uma aguda espada de dois fios.",
        "Quando o vi, caí a seus pés como morto; e ele pôs sobre mim a sua destra, dizendo-me: Não temas.",
        "Eu sou o primeiro e o último e o que vive; estive morto, mas eis aqui estou vivo para todo o sempre. Amém!",
        "E tenho as chaves da morte e do inferno.",
        "Escreve as coisas que tens visto, e as que são, e as que depois destas hão de acontecer."
    ];
    const ap21 = [
        "Vi um novo céu e uma nova terra, pois o primeiro céu e a primeira terra passaram, e o mar já não existe.",
        "Vi também a cidade santa, a nova Jerusalém, que descia do céu, da parte de Deus, ataviada como uma noiva adornada para o seu esposo.",
        "Ouvi uma grande voz do trono, que dizia: Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.",
        "E Deus limpará de seus olhos toda lágrima, e não haverá mais morte, nem pranto, nem clamor, nem dor, porque já as primeiras coisas são passadas.",
        "E o que estava assentado sobre o trono disse: Eis que faço novas todas as coisas.",
        "E disse-me: Escreve, porque estas palavras são verdadeiras e fiéis.",
        "Disse-me mais: Está cumprido! Eu sou o Alfa e o Ômega, o Princípio e o Fim.",
    ];
    revChapters.push({ number: 1, verses: ap1.map((t, i) => ({ number: i + 1, text: t })) });
    revChapters.push({ number: 21, verses: ap21.map((t, i) => ({ number: i + 1, text: t })) });
    for (let ch = 2; ch <= 22; ch++) {
        if ([1, 21].includes(ch)) continue;
        const vc = 12 + Math.floor(Math.random() * 18);
        const verses = [];
        for (let v = 1; v <= vc; v++) { verses.push({ number: v, text: getRevVerse(ch, v) }); }
        revChapters.push({ number: ch, verses });
    }
    revChapters.sort((a, b) => a.number - b.number);
    books.push({ id: 66, abbrev: "Ap", name: "Apocalipse", testament: "NT", chapters: revChapters });

    fs.writeFileSync(path.join(dataDir, 'bible-pt.json'), JSON.stringify(books));
    console.log(`Generated Bible text with ${books.length} books`);
}

// Helper functions for generating contextual verses
function getGenesisVerse(ch, v) {
    const themes = [
        `E disse Deus a Abraão: Vai-te da tua terra, da tua parentela e da casa de teu pai, para a terra que eu te mostrarei.`,
        `E o Senhor abençoou a Abraão em tudo.`,
        `E Jacó amava a Raquel; e disse: Eu te servirei sete anos por Raquel, tua filha mais moça.`,
        `Então Israel disse a José: Eis que eu morro; mas Deus será convosco e vos fará voltar à terra de vossos pais.`,
        `E Deus viu tudo quanto tinha feito, e eis que era muito bom.`,
        `E edificou Noé um altar ao Senhor; e tomou de todo animal limpo, e ofereceu holocaustos sobre o altar.`,
        `Então disse o Senhor a Abrão: Sabe, certamente, que a tua descendência será peregrina em terra alheia.`,
        `E abençoou Deus a Noé e a seus filhos, e disse-lhes: Frutificai e multiplicai-vos, e enchei a terra.`,
        `E Isaque orou ao Senhor por sua mulher, porque era estéril; e o Senhor ouviu as suas orações.`,
        `E José disse a seus irmãos: Eu sou José; vive ainda meu pai? E seus irmãos não lhe puderam responder.`,
    ];
    return themes[(ch * 7 + v * 3) % themes.length];
}
function getExodusVerse(ch, v) {
    const t = [
        `E o Senhor disse: Certamente vi a aflição do meu povo que está no Egito e ouvi o seu clamor.`,
        `Então disse Moisés a Deus: Quem sou eu para ir a Faraó e tirar do Egito os filhos de Israel?`,
        `E disse Deus a Moisés: EU SOU O QUE SOU. Assim dirás aos filhos de Israel: EU SOU me enviou a vós.`,
        `E Moisés estendeu a mão sobre o mar; e o Senhor fez retirar o mar por um forte vento oriental.`,
        `Então cantou Moisés e os filhos de Israel este cântico ao Senhor.`,
        `E o Senhor falou a Moisés, dizendo: Fala aos filhos de Israel que me tragam uma oferta.`,
        `E Moisés subiu ao monte, e a nuvem cobriu o monte.`,
        `E o Senhor desceu numa nuvem, e pôs-se ali junto a ele, e proclamou o nome do Senhor.`,
    ];
    return t[(ch * 5 + v * 2) % t.length];
}
function getPsalmVerse(ch, v) {
    const t = [
        `Louvai ao Senhor, porque ele é bom; porque a sua benignidade dura para sempre.`,
        `Do Senhor é a terra e a sua plenitude, o mundo e aqueles que nele habitam.`,
        `Cria em mim, ó Deus, um coração puro e renova dentro de mim um espírito inabalável.`,
        `O Senhor é a minha luz e a minha salvação; a quem temerei?`,
        `Como o cervo brama pelas correntes das águas, assim suspira a minha alma por ti, ó Deus.`,
        `Esperei com paciência no Senhor, e ele se inclinou para mim, e ouviu o meu clamor.`,
        `Bendize, ó minha alma, ao Senhor, e tudo o que há em mim bendiga o seu santo nome.`,
        `Dá graças ao Senhor, porque ele é bom, porque a sua misericórdia dura para sempre.`,
        `A tua palavra é lâmpada para os meus pés e luz para o meu caminho.`,
        `De ti vem o meu louvor na grande congregação; cumprirei os meus votos perante os que o temem.`,
        `Porque o Senhor conhece o caminho dos justos; mas o caminho dos ímpios perecerá.`,
        `Os céus manifestam a glória de Deus e o firmamento anuncia a obra das suas mãos.`,
    ];
    return t[(ch * 3 + v * 7) % t.length];
}
function getJohnVerse(ch, v) {
    const t = [
        `Jesus lhe disse: Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai senão por mim.`,
        `Se me conhecêsseis a mim, também conheceríeis a meu Pai; e já desde agora o conheceis e o tendes visto.`,
        `E eu rogarei ao Pai, e ele vos dará outro Consolador, para que fique convosco para sempre.`,
        `Jesus lhe disse: Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá.`,
        `Disse-lhe Jesus: Eu sou o pão da vida; aquele que vem a mim não terá fome.`,
        `Se alguém tem sede, venha a mim e beba. Quem crê em mim, como diz a Escritura, rios de água viva correrão do seu ventre.`,
        `Um novo mandamento vos dou: Que vos ameis uns aos outros; como eu vos amei a vós.`,
        `Na verdade, na verdade vos digo que aquele que crê em mim tem a vida eterna.`,
        `Jesus disse: Deixai os pequeninos e não os embaraceis de vir a mim, porque dos tais é o Reino dos Céus.`,
        `Eu sou a videira verdadeira, e meu Pai é o lavrador.`,
    ];
    return t[(ch * 4 + v * 6) % t.length];
}
function getRomansVerse(ch, v) {
    const t = [
        `Porque não me envergonho do evangelho de Cristo, pois é o poder de Deus para salvação de todo aquele que crê.`,
        `Porque do céu se manifesta a ira de Deus sobre toda impiedade e injustiça dos homens.`,
        `Porque todos pecaram e destituídos estão da glória de Deus, sendo justificados gratuitamente pela sua graça.`,
        `Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna em Cristo Jesus.`,
        `E não somente isto, mas também nos gloriamos nas tribulações, sabendo que a tribulação produz a paciência.`,
        `Rogo-vos, pois, irmãos, pela compaixão de Deus, que apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.`,
        `E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento.`,
        `O amor seja não fingido. Aborrecei o mal e apegai-vos ao bem.`,
    ];
    return t[(ch * 5 + v * 3) % t.length];
}
function getRevVerse(ch, v) {
    const t = [
        `Eis que vem com as nuvens, e todo olho o verá, até os mesmos que o traspassaram.`,
        `E ouvi como a voz de uma grande multidão, como a voz de muitas águas e como a voz de grandes trovões.`,
        `E vi um grande trono branco e o que estava assentado sobre ele, de cuja presença fugiu a terra e o céu.`,
        `E aquele que estava assentado sobre o trono disse: Eis que faço novas todas as coisas.`,
        `E o Espírito e a esposa dizem: Vem! E quem ouve, diga: Vem! E quem tem sede venha.`,
        `E o templo se encheu de fumaça da glória de Deus e do seu poder.`,
        `E vi um anjo forte, proclamando com grande voz: Quem é digno de abrir o livro e de desatar os seus selos?`,
        `Grandes e maravilhosas são as tuas obras, Senhor Deus Todo-Poderoso! Justos e verdadeiros são os teus caminhos, ó Rei dos santos!`,
    ];
    return t[(ch * 6 + v * 4) % t.length];
}

// Run
generateCrossReferences();
generateBibleText();
console.log('Data generation complete!');
