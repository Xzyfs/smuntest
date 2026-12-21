import { useParams, Link } from 'react-router-dom';
import './CommitteeDetail.css';
import './Resources.css';

const CommitteeDetail = () => {
    const { committeeId } = useParams();

    // Photo mapping - first name lowercase, special cases for Vedant Prakash and Vedant Beriwal
    const getPhotoPath = (name) => {
        const firstName = name.split(' ')[0].toLowerCase();

        // Special cases
        if (name === 'Vedant Prakash') return '/photos/vedant prakash.JPG';
        if (name === 'Vedant Beriwal') return '/photos/vedant beriwal.JPG';

        return `/photos/${firstName}.JPG`;
    };

    // Available photos
    const availablePhotos = [
        'aaditri', 'aanya', 'aishani', 'avika', 'deeksha',
        'hrishik', 'jayanti', 'krish', 'manasvi', 'prisha', 'shiven', 'sreeparna',
        'tanvi', 'tejas', 'vedant beriwal', 'vedant prakash', 'vivan', 'raghav', 'samaira', 'uma', 'prashali', 'jai', 'gaurang', 'sharanya', 'arunika', 'shreya', 'pratik', 'kunal', 'shaurya'
    ];

    const hasPhoto = (name) => {
        const firstName = name.split(' ')[0].toLowerCase();
        if (name === 'Vedant Prakash') return availablePhotos.includes('vedant prakash');
        if (name === 'Vedant Beriwal') return availablePhotos.includes('vedant beriwal');
        return availablePhotos.includes(firstName);
    };

    // Committee data
    // logoStyle: 'cover' = fill circle completely, 'scaled' = larger logo with less padding
    const committees = {
        'general-assembly': {
            name: 'DISEC-ECOFIN Joint Committee',
            shortName: 'DISEC-ECOFIN',
            logo: '/committees/Logos/disec-ecofin-2027.png',
            logoStyle: 'cover',
            directors: [
                { name: 'Varenya Shekhar' },
                { name: 'Kiaan Uppal' },
                { name: 'Neil Navin Verma' }
            ],
            additionalDirectors: ['Saayesh Aggarwal'],
            email: 'unga2026.smun@gmail.com',
            bgGuide: '/background_guides/disec-bg.pdf',
            procGuide: '/procedural_guides/disec-proc.pdf',
            agenda: 'Addressing the Proliferation of Lethal Autonomous Weapons Systems and the Restructuring of the Global Economic and Security Order.',
            freezeDate: '22nd April, 2027',

            writeup: [
                `"In a dark place we find ourselves, and a little more knowledge lights our way"`,
                `Turmoil, instability, and chaos. This marks the current state of an entire continent. A continent erupting in flames, being pulled apart by forces far larger than its borders. The Democratic Republic of Congo currently stands at the epicenter of one of the most prominent and complex geopolitical conflicts, often termed as "Africa's World War". Rivalry between African states, foreign intervention, non-state actors, widespread instability, political fragmentation, humanitarian devastation, and the rise of regional militant groups have led to extreme conflict.`,
                `The assassination of President Laurent Kabila on 16th January, 2001 destabilised an already crumbling nation, leading to internal turmoil, and raising questions about sovereignty, and most importantly, the future of peace in Africa, and the world. The failure to implement frameworks caused the rise of proxy-wars, scarring the continent with unbridled conflicts, leading to chaos within the international community and the dismantling of the ideal fundamental idea of peace.`,
                `The General Assembly convenes on the 18th of January, 2001, to discuss the multifaceted crisis in the Democratic Republic of Congo in the aftermath of the assassination of Laurent Kabila, within the broader context of the protracted regional conflict. This agenda situates the delegates at a critical juncture marked by drastic political uncertainty and profound economic destabilisation. The committee should set its sights on the erosion of state authority, the involvement of non-state actors and the role of illicit arms trade in sustaining conflict in Central Africa.`,
                `A special emphasis must be set on the regional ramifications of the conflict, including (but not limited to) cross border militarisation and the threat posed to African peace, security and sovereignty. The ethnic conflicts between the Hutus and Tutsis further fueled the domestic discontent with the Kabila government. This eventually involved the armed forces from Rwanda and Uganda (anti-Kabila) and Zimbabwe, Angola, Namibia, and Chad (pro-Kabila).`,
                `DISEC will evaluate the existing international mechanisms related to disarmament, peacekeeping, along with conflict prevention, seeking light from the Congolese conflict. Through substantive deliberation, you, the delegates must seek to advance coordinated international collaboration to promote stability in the region, not just for Africa, but for humanity as a whole.`
            ]
        },
        'humanitarian-committee': {
            name: 'Intergovernmental Committee on Refugees (ICR)',
            shortName: 'ICR',
            logo: '/committees/Logos/icr-humanitarian-2027.jpg',
            logoStyle: 'scaled',
            directors: [
                { name: 'Divispruk Kapoor' },
                { name: 'Aryav Sachan' },
                { name: 'Avyukt Prasad' }
            ],
            additionalDirectors: ['Diya Aggarwal'],
            rapporteur: 'Asmi Chaudhary',
            email: 'unrwa2026.smun@gmail.com',
            bgGuide: '/background_guides/humanitarian-bg.pdf',
            procGuide: '/procedural_guides/humanitarian-proc.pdf',
            agenda: 'Addressing the emergency measures for the rescue and protection of civilians and refugees fleeing persecution in Nazi-occupied Europe',
            freezeDate: '1st May, 1943',

            writeup: [
                `"No one puts their children in a boat unless the water is safer than the land" - Warsan Shire`,
                `In situations of armed conflict, the United Nations and the international community as a whole carry an obligation to protect civilian populations caught amid the hostilities. As wars escalate and conflicts become increasingly urbanised and protracted, innocent civilians are often denied access to basic necessities such as food, medical care, shelter, and safe passage. The need to establish humanitarian corridors is quite clear considering that the inability to do so poses a direct threat to civilian survival and represents a significant challenge to the effective application of international humanitarian law.`,
                `Owing to ongoing military operations, shifting frontlines, and the increased risk of violence in civilian areas, current conflicts often make it difficult to establish humanitarian corridors. Both the displaced people seeking evacuation and the humanitarian workers trying to provide life-saving aid face danger owing to these dangerous circumstances. In this regard, the international community bears the responsibility of promoting communication, securing ceasefires, and guaranteeing adherence to the neutrality and security of humanitarian operations conducted by the UN.`,
                `One such example, which has put the international community at a standstill is the plight of the Palestinian refugees in the Near-east. The 'Nakba' or ethnic cleansing initiated by the State of Israel in 1948, formed the foundation of the 1948 Palestine war. Consequently, the United Nations Relief and Works Agency for Palestine Refugees in the Near East (UNRWA) was established in 1949 by the United Nations General Assembly.`,
                `Since October 2023, however, the living conditions of the Palestinians have only deteriorated as the Israel-Hamas war caused famine, instability and violence to deepen its hold over the Gaza Strip and the surrounding regions, with nearly 5.9 million registered refugees living in the registered camps since the start of the conflict. The question of safeguarding humanitarian corridors in these active conflict zones is more pertinent than ever.`,
                `This committee requires you to take up the responsibility to manoeuvre through the narrow lanes of diplomacy, dialogue and cooperation and the very existence of the Palestinian people depends on your ability to handle it. The question is, delegates, will this community continue to live in darkness and uncertainty, or can the international community come together to act as the torchbearers of change and humanity?`
            ]
        },
        'un-security-council': {
            name: 'United Nations Security Council (Futuristic)',
            shortName: 'UNSC',
            logo: '/committees/Logos/unsc-2027.png',
            logoStyle: 'scaled',
            directors: [
                { name: 'Kanav Rakheja' },
                { name: 'Ishaan Kapoor' }
            ],
            additionalDirectors: ['Agastya Krishna Kumar', 'Ayaan Bharadwaj'],
            email: 'unsc2026.smun@gmail.com',
            bgGuide: '/background_guides/unsc-bg.pdf',
            procGuide: '/procedural_guides/unsc-proc.pdf',
            agenda: 'The Question of Malacca',
            dateOfConvening: '31 Jul 2031',
            freezeDate: '27 Dec 2026',
            doubleDelegate: true,

            writeup: [
                `The stage is set for a conquest in the frozen firmament of the High North. As the old order fractures and the institutions falter, their authority thaws like frost beneath the sun. Greenland emerges from the margins to the very centre of global calculations. Once marginalised, Africa transforms into a colosseum of international rivalry. Competing powers entrench themselves through debt, security and development.`,
                `Amidst this pressure, a charismatic pan-African movement, built around continental unity through water security and shared technological advancements, gains momentum like storm clouds gathering over the savannah. In an era of fragmentation, India aligns its strategic ambitions with the weight of its cultural and civilizational inheritance, ancient and audacious. Following a decisive victory in Ukraine, Russia resurges, expands its influence, and revives a sphere of control that stretches across the region like a shadow across the snow.`,
                `A powerful Southeast Asian alliance emerges as states coordinate militarily to protect their sovereignty and survival against the encroaching tide. A new South American alliance takes shape, a nimbus, transforming regional cooperation into strategic leverage, solidarity into strength. This is not a contest of strategic posturing nor restrained by policy but of survival, where economic lifelines and geopolitical dominance merge into a single, unforgiving calculus. Once distant and forgotten, Greenland rises as a land of near mythic consequence.`,
                `As the world disintegrates into chaos, there emerge, simultaneously, certain dark forces that seek to penetrate the most prestigious addresses of power. Operating from the shadows, these clandestine organisations dictate policy with silent authority, engineer the electorates with calculated precision, and manufacture crises to advance interests that serve no nation, no people, but only themselves.`,
                `At the heart of the struggle over Greenland lies a question that every nation must confront: whether their leaders dare to reshape their destiny at the risk of losing everything, or accept a diminished place in the global order. Greenland stands as the last crown of the Earth, and whoever claims it inherits not the land alone, but the authority to shape the destiny of the world that follows.`
            ]
        },
        'indian-committee': {
            name: "The President's Special Session of the Lok Sabha",
            shortName: 'Lok Sabha',
            logo: '/committees/Logos/lok-sabha-2027.jpg',
            logoStyle: 'cover',
            directors: [
                { name: 'Adidev Singh' },
                { name: 'Auraj Razdan' },
                { name: 'Ruhaan Raj Gaggar' }
            ],
            additionalDirectors: ['Ishaan Sharma', 'Ameyavikrama Rathi'],
            email: 'ssloksabha2026.smun@gmail.com',
            bgGuide: '/background_guides/lok-sabha-bg.pdf',
            procGuide: '/procedural_guides/lok-sabha-proc.pdf',
            agenda: 'Classified',
            freezeDate: 'Classified',

            writeup: [
                `Atal Bihari Vajpayee: "Terrorism has become a festering wound. It is an enemy of humanity."`,
                `On December 13, that wound cut straight into the heart of the Indian Republic. Gunfire has stopped, but the reverberations haven't. Terror forced its way into the nation's most sacred democratic sanctum and opened fire on the very chamber where the mandate of a billion people becomes law. The Parliament of India was sieged, its sandstone walls torn by bullets and its members metres away from an unprecedented national rupture.`,
                `The attack unfolded in an uncertain new world forged in the crucible of 9/11. Nine Indians became the victims of what should have been an unremarkable winter day inside the country's most secure institution. The nation was left reeling as it pondered: Was this Pakistan striking back after the humiliation of Kargil, or was there a darker hand within our own borders?`,
                `With the Prevention of Terrorism Ordinance already in effect and the pressure building for its conversion into a permanent Prevention of Terrorism Act, India faced a recurring question, how much power can a democracy surrender in the name of defending itself? Supporters demand exceptional tools for exceptional threats, but India's own history warns otherwise. MISA normalised sweeping detentions; TADA empowered the State far beyond necessity. POTA risks becoming the next entry in this lineage.`,
                `If the Parliament, the beating heart of the Indian democracy, can be threatened so brazenly, what does it imply for the courts, the states, the civil administration, or the ordinary citizen who believes the Republic's institutions still stand safe? Someone, somewhere, failed and yet in this moment of vulnerability, the House stands divided, its coalition government strained by competing compulsions at a time when unity should be instinctive.`,
                `The stakes could not be higher as this House convenes. Every word spoken, every position taken, and every decision made will shape not only how India responds today, but how it defends itself in the years to come. The weight of the Republic now rests on each of you, the Parliamentarians. Jai Hind!`
            ]
        },
        'crisis-committee': {
            name: 'Dawn of the Wilted',
            shortName: 'Dawn of the Wilted',
            logo: '/committees/Logos/dawn-of-the-wilted-2027.jpg',
            logoStyle: 'cover',
            directors: [
                { name: 'Eira Jha' },
                { name: 'Savya Karri' },
                { name: 'Raaga Varunika Chaudhary' },
                { name: 'Aryaman Katoch' }
            ],
            additionalDirectors: ['Aarav Mishra', 'Shreyansh Singh'],
            email: 'adhoc2026.smun@gmail.com',
            bgGuide: '/background_guides/crisis-bg.pdf',
            procGuide: '/procedural_guides/crisis-proc.pdf',
            agenda: 'The War of the Roses',
            freezeDate: '13th March, 1461',
            writeup: [
                `The Ad-Hoc Committee of Sanskriti Model United Nations will provide the delegates with an immersive experience into a world of chaos and conflict. The committee will move at a fast pace, requiring the delegates to be creative and willing to take high stakes decisions.`,
                `"All shall be revealed in due time"`,
            ],
            hiddenAscii: `
77777777777777777777   66666666666666666666   77777777777777777777
77777777777777777777   66666666666666666666   77777777777777777777
                7777   6666                                   7777
               7777    6666                                  7777
              7777     6666                                 7777
             7777      666666666666666666                  7777
            7777       6666666666666666666                7777
           7777        6666           6666               7777
          7777         6666           6666              7777
         7777          6666666666666666666             7777
        7777           666666666666666666             7777
`
        },
        'semi-crisis-committee': {
            name: 'The Order of the Azure Dragon',
            shortName: 'The Order of the Azure Dragon',
            logo: '/committees/Logos/azure-dragon-2027.png',
            logoStyle: 'scaled',
            directors: [
                { name: 'Madhav Gopal Kamath' },
                { name: 'Aashi Chaure' }
            ],
            additionalDirectors: ['Hardika Roy', 'Ananya Bharadwaj'],
            email: 'csc2026.smun@gmail.com',
            bgGuide: '/background_guides/csc-bg.pdf',
            procGuide: '/procedural_guides/csc-proc.pdf',
            agenda: "The Qing Council's reckoning with the Taiping Heavenly Kingdom Rebellion",
            freezeDate: '25th May, 1856',
            writeup: [
                `Italy shudders as the winds of change blow strongly through, threatening to tip over as her fate balances precariously on a knife's edge. As the forces of the Holy Roman Emperor Charles V gather in the north, the land of Julius Caesar and Marcus Aurelius fears being overrun by the Empire bearing its name and the onus for its defence now lies with the Cognac Strategic Conclave; a shaky alliance formed on the foundation of necessity, not trust.`,
                `The League convenes in the wake of the Holy Roman Empire's demolition of French might at Pavia, the Habsburgs now boasting control of both Milan and Naples. The French Army, which once threatened to invade all of Italy is now, its protector. With Italy's fate resting on so unlikely a shield, the Conclave is the last line of defense against the Habsburgs' domination of Europe.`,
                `Foreign powers circle, looking for an opportunity such as the one that the Ottomans took advantage of to wound the Empire at the battle of Mohacs as King Henry VIII looked on with feigned detachment. It falls to you to decide if the devil you know is better than the devil you don't. Simultaneously, Charles' presence looms, biding his time and waiting for his armies to ring the death knell for Italy.`,
                `The Conclave assembles at the behest of Pope Clement VII and comprises the states of France, Venice, Milan, Florence and the Papal States. As delegates, you will assume the roles of rulers, nobles and generals & must consider your personal allegiances and ambitions in addition to the overarching conflict. Alliances will be formed and broken, battles will be fought, and crises will be abundant as you strive to formulate the Corex Bellorum.`,
                `The bards will sing about this for millennia to come. What do you wish to be remembered as? The noble alliance which defended Italy against all odds, or the ineffective posturers who squabbled as Rome fell into ruin? Delegates, your mettle will be forged in the crucible of war. Act, or succumb to the verdict of history.`
            ]
        },
        'specialised-committee': {
            name: 'The Kremlin Concord',
            shortName: 'The Kremlin Concord',
            logo: '/committees/Logos/artemisia-atomic-cabinet-2027.png',
            logoStyle: 'scaled',
            directors: [
                { name: 'Aarav Mishra' },
                { name: 'Arnav Gupta' },
                { name: 'Kartik Mishra' }
            ],
            additionalDirectors: ['Anirudh Nair', 'Aadya Malhotra'],
            email: 'ussenate2026.smun@gmail.com',
            bgGuide: '/background_guides/senate-bg.pdf',
            procGuide: '/procedural_guides/final-proc.pdf',
            agenda: 'The Chornobyl Tragedy (Formulating a Decisive Response to the Disaster while Upholding the Integrity of the Socialist Union and Soviet Hegemony in Eastern Europe alongside Resisting Pressure from the West)',
            freezeDate: '28 April 1986',

            writeup: [
                `"Desperate Times, Desperate Measures"`,
                `In the early hours of September 15th, an institution that was considered to be the "titan" of Wall Street, the 158-year-old investment bank Lehman Brothers, filed for bankruptcy. The world's largest economy now stands on the verge of collapse. Within minutes, shockwaves tore through the global market, rattling the various financial capitals across the world as the markets convulsed, credit froze, and the investors' trust evaporated into thin air.`,
                `The Collapse of '08 was not just an ordinary market crash. Since 2003, trillions of dollars have been funneled into the deeply unpopular war that America was fighting in Iraq, and this left the domestic economy to rot in silence. Home loans were no longer evaluated on the ability to repay but rather on their capacity to be traded. Through layers of financial trickery, fragile mortgages were repackaged and dispersed across global markets.`,
                `The result was a tanked economy addicted to leverage, far from reality, and on the verge of collapse. As of now, corporate giants are shedding jobs by thousands, banks are in free fall, insurers are on the edge, and millions of Americans are hopelessly watching their American Dream go into vain.`,
                `The President has called for an Extraordinary/Emergency Session of the United States Senate. The Senate is now faced with a path with no safe choice. The delegates of the Emergency Session of the 110th United States Senate will be stepping into the shoes of key senators and other key political and financial figures. The war in Iraq is not going away. Should it continue, and, if so, how are we going to pay for it? This is more than a financial crisis. It is a test of the American system of Government.`
            ]
        },
        'justice-committee': {
            name: 'The Taliban Tribunal: Terror on Trial',
            shortName: 'The Taliban Tribunal',
            logo: '/committees/Logos/taliban-tribunal-2027.jpg',
            logoStyle: 'cover',
            directors: [
                { name: 'Jaivir Dhingra' },
                { name: 'Vinaayak Banerjee' },
                { name: 'Aarav Gupta' }
            ],
            additionalDirectors: ['Amyra Kumar', 'Shaurya Jindal'],
            email: 'tjc2026.smun@gmail.com',
            bgGuide: '/background_guides/justice-bg.pdf',
            procGuide: '/procedural_guides/justice-proc.pdf',
            agenda: 'Checking legality of Operation Enduring Freedom following the September 11 attacks (Use of force by United States Of America against Afghanistan)',
            freezeDate: '15th November, 2001 (Progressive Date)',
            writeup: [
                `"End to war is not an end to justice."`,
                `No longer does the mechanical hum of decimation echo across the Tokyo skies. A simple five days have passed since the emperor declared his defeat on the radio, bestowing upon his people the kindest mercy he has offered thus far. The bloodied and battered lands of East Asia, long exhausted from massacres, murders and mass brutality, now wait with bated breath. Emperor Hirohito and his high command face yet another war against the West; only this time, in the courtroom.`,
                `The fate of the nation, the torchbearers of its downfall, the Japanese High Command, now await trial. Forced to address the consequences of their crimes, the military men of Japan must confront their own reflections in the river of blood they left screaming in their wake. With the emperor claiming surrender, the loud screams on the battlefields have now fallen silent.`,
                `Japan finds itself in disarray, lacking any political system. Prolonged wars have also drained the country economically. Its cities have been brought to shambles, with its citizens crushed. Having signed no document stating its official surrender, its future remains uncertain. But not all citizens' hopes have been extinguished. Their conscience and heterodoxical ideology still push them to fight. To address this sensitive issue, 'The Tribunal of the Fallen Sun' was conceived.`,
                `Delegates will broadly split up into the Allied and the Axis powers and will be given the task to put forward and defend accusations and question accountability. As the tribunal convenes, this is no longer a question of victory or defeat. It's about accountability. The men who once issued orders from behind the maps now face the consequences for their actions.`
            ]
        },
        'unca-journalism': {
            name: 'Foreign Press Association in Berlin (VAP)',
            shortName: 'VAP',
            logo: '/committees/Logos/unca-journalism-vap-2027.png',
            logoStyle: 'cover',
            directors: [
                { name: 'Sharadha K.V.' },
                { name: 'Aaliya Kapil' },
                { name: 'Disha Karmakar' }
            ],
            additionalDirectors: ['Jaidev Vikas Dhoot', 'Praanya Nath'],
            email: 'uncajournalism2026.smun@gmail.com',
            bgGuide: '/background_guides/unca-journalism-bg.pdf',
            procGuide: '/procedural_guides/unca-journalism-proc.pdf',
            agenda: [
                'Examining the Weltbühne Trial, with a Special Emphasis on the Role of Investigative Journalism in Exposing State Secrecy and the Rise of Nazism in Germany',
                'Reporting the Conference'
            ],
            freezeDate: '23 November, 1931',

            writeup: [
                `"When the people will to live, Destiny must surely respond" - Abul-Qacem Echebbi, Tunisian poet`,
                `The Arab Spring began, as most revolutions often do: with silence. In December 2010, when Mohamed Bouazizi set himself ablaze in Sidi Bouzid, the Tunisian state attempted to erase the radical act of self-immolation from public memory through an aggressive media blackout. What followed exposed a fundamental tension at the heart of modern political power: the desire of authoritarian regimes to control narratives, and the growing impossibility of doing so in a digitised world. The blackout was no longer a barrier but a provocation. The Tunisian Revolution demonstrated that control over territory no longer guaranteed control over meaning. Power struggled to keep pace with a media ecology that was fragmented, transnational, and resistant to central authority. This dynamic reverberated across the region, inspiring movements in Egypt, Libya, Yemen, and beyond. Tunisia became both a political and communicative blueprint for revolt.`,
                `This agenda asks delegates to examine the media not as a neutral backdrop to revolution, but as a contested site of power. Bouazizi's act exposed not only economic precarity but a deeper democratic deficit, where grievance had no lawful channel.`,
                `The UNCA journalists' various committee sessions will be divided into writing sessions and crisis sessions. During writing sessions, the journalists will be expected to work on their allotted article pieces. Whereas, in crisis sessions, journalists will need to deliberate and debate upon the crisis at hand, and will need to come up with solutions for the same.`,
                `Every journalist is allotted a news agency, which becomes their portfolio for the rest of the conference. Journalists are obligated to adopt the bias of their news agency throughout reporting and committee sessions, which depends on several factors such as ownership, political affiliations, and the country in which their news agency is based. Admitting one's bias goes against the ethics of journalism; hence, no news agency can ever own up to being prejudiced, which provides news agencies a nuance most other portfolios lack.`,
                `Over the three days of the conference, journalists will be mandated to compose a myriad of articles of varied kinds. For example: Position Papers, Feature pieces, Analytical and Counter Analytical pieces, Opinion Editorials, Press Conference critiques, Beats, Case Studies, and more.`,
                `UNCA's journalists also have the unique opportunity to conduct press conferences, where they interrogate the delegates of their allotted sub-committees. Here, they possess the power to hold the delegates accountable by posing critically thought-out questions on pertinent issues. Journalists are expected to garner solidarity towards their bias through the press conference proceedings.`,
                `The UNCA publishes three editions of the newsletter during each SMUN, each of which includes media chosen based on their proficiency. Furthermore, every submission received by the Executive Board is posted on the UNCA blog to ensure that all delegates can review one another's work.`
            ]
        },
        'unca-photography': {
            name: 'United Nations Correspondents Association - Photography',
            shortName: 'UNCA-P',
            logo: '/committees/Logos/unca-photography-2027.jpeg',
            logoStyle: 'cover',
            directors: [
                { name: 'Sara Afzal' },
                { name: 'Tabitha Thomte' },
                { name: 'Aditi Rajyalakshmi' }
            ],
            additionalDirectors: ['Nitya Sarkar', 'Isabelle Paiva', 'Aradhita Mittal'],
            email: 'uncap2026.smun@gmail.com',
            bgGuide: '/background_guides/unca-photography-bg.pdf',
            procGuide: '/procedural_guides/unca-photography-proc.pdf',
            agenda: 'Lens of Legacy: Capturing Debate, Diplomacy and Decision',

            writeup: [
                `The photographers are an essential part of SMUN. Being a part of this committee, a photographer must capture the pivotal moments and provide an artistic perspective through each image. From covering the mundane committee proceedings to dramatic crisis sessions, the UNCA photographers aim to shed light to the unnoticed. To be a successful delegate of this committee, one must capture the essence of SMUN.`,
                `The committee sessions of the UNCA-Photographers will be segregated into photography sessions, and crisis sessions. During photography sessions, photographers will be required to work on their tasks and submissions and during crisis sessions, photographers will have to use their skills under high pressure circumstances and work as a team. The crisis challenges the delegates' photography skills in a way that inspires creative thinking under pressure. Unlike regular tasks, where delegates work individually, the crisis is based on teamwork. It includes constraints, quick thinking and a tight deadline. The delegates may also be required to participate in an Unmoderated Caucus by informally debating and creating alliances, working with, or against each other.`,
                `Over the course of the conference, the delegates are assigned several tasks. Each session brings its own challenge, encouraging photographers to think on their feet and break the barriers through their creativity.`,
                `Captions enable the delegates to put into words their unique perspectives and capture the essence of the conference. For each picture, the delegates are required to write a caption which describes the ideas of the subject and committee proceedings, all while keeping in mind their agency biases.`,
                `Each delegate is allotted a news agency, and their role is to reflect that agency's history, rivalries, and most importantly, its biases. Understanding these biases allows delegates to capture moments and write captions that reflect their agency's perspective. These biases may be political, ideological, or regional in nature. For instance, a delegate representing The Jerusalem Post would take photographs and craft captions aligned with the interests and stances of the State of Israel.`,
                `Delegates are assigned committees to record videos of the Press Conference in. A committee-wise schedule for the Press Conference is given out to the delegates.`,
                `Please note that to partake in the committee, the photographer must be in possession of a DSLR camera.`
            ]
        },
        'unca-cartoonists': {
            name: 'Investigative Press Bureau on Covert Human Experimentation',
            shortName: 'UNCA-C',
            logo: '/committees/Logos/unca-cartoonists-ipb-2027.png',
            logoStyle: 'cover',
            directors: [
                { name: 'Yehom Konwar Gogoi' }
            ],
            additionalDirectors: ['Amara Sangma', 'Vivasvaan Sharma', 'Abhigyan Lakhar'],
            email: 'Uncac2026.smun@gmail.com',
            bgGuide: '/background_guides/unca-cartoonists-bg.pdf',
            procGuide: '/procedural_guides/unca-cartoonists-proc.pdf',
            agenda: [
                'Uncovering Project MKUltra: Exposing State Secrecy, Clandestine Psychological Testing, Institutional Misconduct, and Media Suppression',
                'Covering the Conference via Political Cartooning'
            ],
            freezeDate: '11 June 1975',

            writeup: [
                `In an age awash with information and yet governed by silence, an unnamed voice dared to speak through the hush of power. One mail, 11.5 million documents, 2.6 terabytes of enforced obscurity. On 3rd April 2016, what the world witnessed was not merely the biggest information leak of history; it was a collective outcry of truths long buried and voices long silenced. The Panama Papers exposed an intricate network of financial secrecy that entangled political leaders, multinational corporations, and elites across the globe. These revelations reverberated across the globe, faltering governments, intensifying public outrage, and dragging elites into the light of unforgiving scrutiny.`,
                `In the wake of the Panama Papers, journalists across the globe were reminded of the cost of deviance. Surveillance became routine, harassment and threats against journalists were orchestrated and the very institutions tasked with protecting free expression stood complicit in its erosion. Delegates, each one of you is entrusted to navigate through this profound rupture. Newsrooms work under siege, encircled by surveillance and intimidation of state machineries. The lines between national security and political self-preservation are actively being blurred. Will the press continue to challenge entrenched power structures, even at its own institutional cost? Delegates, the fate of the press teeters on your pens.`,
                `At SMUN, cartoonists function as visual narrators, translating committee debates, negotiations and tensions into nuanced emotions and imagery. The committee sessions would be divided into cartooning sessions and crisis sessions. During the cartooning sessions, delegates will work on their assigned task, while during crisis sessions, they will deliberate and debate on the crisis at hand.`,
                `Over the course of the conference, the delegates will be assigned various tasks, all of which must be completed and submitted by set deadlines. Tasks include Illustratives, Comic Scripts, Caricatures, Perspective Cartoons, Object-Based Cartoons, amongst others. Their role is to observe the proceedings of their sub-committee and capture the essence of political speeches, debates, and crises, translating them into impactful caricatures that utilize humour and satire. Cartoonists will also be participating in a press conference, wherein they will be posing challenging yet indispensable questions to the delegates in their assigned sub-committee.`,
                `Cartoonists serve as representatives of their allotted news agencies and will be required to navigate through the finer distinctions of reporting. Delegates are expected to take into account their news agencies' political affiliations, ownership, the socio-political context, and demonstrate it consistently throughout the conference, in both their cartoons and the arguments they present during crisis speeches. They are required to actively partake in committee proceedings, adhere to the deadlines of task submissions, and convey their stance and propose viable solutions during verbal crises.`
            ]
        }
    };

    const committee = committees[committeeId];


    return (
        <div className="committee-detail" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
            {committee.hiddenAscii && (
                <div className="hidden-ascii-bg" style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    zIndex: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    pointerEvents: 'auto'
                }}>
                    <pre style={{
                        color: 'transparent',
                        fontFamily: 'monospace',
                        fontSize: '3vw',
                        fontWeight: 'bold',
                        lineHeight: 1.2,
                        userSelect: 'text',
                        textAlign: 'center',
                        margin: 0,
                        padding: '100px 0' // Ensure it's reachable if page is long
                    }}>
                        {committee.hiddenAscii}
                    </pre>
                </div>
            )}
            {/* Hero */}
            <section className="committee-detail-hero" style={{ position: 'relative', zIndex: 1 }}>
                <div className="container">
                    <Link to="/committees" className="back-link">
                        <span className="back-arrow">←</span> Back to Committees
                    </Link>
                    {committee.logo && (
                        <div className={`committee-detail-hero__logo-wrapper ${committee.logoStyle ? `committee-detail-hero__logo-wrapper--${committee.logoStyle}` : ''}`}>
                            <img
                                src={committee.logo}
                                alt={`${committee.shortName} Logo`}
                                className="committee-detail-hero__logo-img"
                            />
                        </div>
                    )}
                    <h1 className="committee-detail-hero__title">{committee.name}</h1>
                    <p className="committee-detail-hero__subtitle">SMUN 2027</p>
                    {committee.doubleDelegate && (
                        <p className="committee-detail-hero__double-delegate">DOUBLE DELEGATE</p>
                    )}
                </div>
            </section>

            {/* Directors Section */}
            <section className="committee-directors" style={{ position: 'relative', zIndex: 1 }}>
                <div className="container">
                    <h2 className="section-title">
                        {committee.directors.length === 1 ? 'Committee Director' : 'Committee Directors'}
                    </h2>
                    <div className="directors-row">
                        {committee.directors.map((director, index) => (
                            <div key={index} className="director-card">
                                <div className="director-card__photo">
                                    {hasPhoto(director.name) ? (
                                        <img src={getPhotoPath(director.name)} alt={director.name} />
                                    ) : (
                                        <div className="director-card__placeholder">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                                <circle cx="12" cy="8" r="4" />
                                                <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <h3 className="director-card__name">{director.name}</h3>
                                <span className="director-card__role">Director</span>
                            </div>
                        ))}
                    </div>

                    {committee.additionalDirectors && (
                        <div className="additional-directors">
                            <p><strong>Additional Directors:</strong> {committee.additionalDirectors.join(', ')}</p>
                        </div>
                    )}

                    {committee.rapporteur && (
                        <div className="additional-directors">
                            <p><strong>Rapporteur:</strong> {committee.rapporteur}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Committee Info & Write-up */}
            <section className="committee-writeup" style={{ position: 'relative', zIndex: 1 }}>
                <div className="container">

                    {/* Prominent Agenda Section */}
                    {committee.agenda && (
                        <div className="committee-agenda">
                            <h2 className="committee-agenda__title">Agenda</h2>
                            <div className="committee-agenda__content">
                                {Array.isArray(committee.agenda) ? (
                                    <ol className="committee-agenda__list">
                                        {committee.agenda.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ol>
                                ) : (
                                    <p>{committee.agenda}</p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Committee Metadata */}
                    <div className="committee-meta">
                        {committee.dateOfConvening && (
                            <div className="committee-meta__item">
                                <h3>Date of Convening</h3>
                                <p>{committee.dateOfConvening}</p>
                            </div>
                        )}
                        {committee.freezeDate && (
                            <div className="committee-meta__item">
                                <h3>Freeze Date</h3>
                                <p>{committee.freezeDate}</p>
                            </div>
                        )}
                        {committee.email && (
                            <div className="committee-meta__item">
                                <h3>Email</h3>
                                <p><a href={`mailto:${committee.email}`}>{committee.email}</a></p>
                            </div>
                        )}
                    </div>

                    {(committee.bgGuide || committee.procGuide || committee.combinedGuide) && (
                        <div className="committee-resources-links" style={{ marginBottom: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            {committee.combinedGuide ? (
                                <a 
                                    href={committee.combinedGuide} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="resource-btn"
                                    style={{ width: 'auto', minWidth: '280px', padding: '1rem 2rem' }}
                                >
                                    Background & Procedure Guide
                                </a>
                            ) : (
                                <>
                                    {committee.bgGuide && (
                                        <a 
                                            href={committee.bgGuide} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="resource-btn"
                                            style={{ width: 'auto', minWidth: '280px', padding: '1rem 2rem' }}
                                        >
                                            Background Guide
                                        </a>
                                    )}
                                    {committee.procGuide && (
                                        <a 
                                            href={committee.procGuide} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="resource-btn resource-btn--secondary"
                                            style={{ width: 'auto', minWidth: '280px', padding: '1rem 2rem' }}
                                        >
                                            Paperwork & Procedure Guide
                                        </a>
                                    )}
                                </>
                            )}
                        </div>
                    )}

                    <h2 className="section-title">About the Committee</h2>
                    <div className="writeup-placeholder">
                        {committee.writeup.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                </div>
            </section>
        </div>
    );
};

export default CommitteeDetail;
