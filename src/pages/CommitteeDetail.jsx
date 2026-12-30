import { useParams, Link } from 'react-router-dom';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { getSecretariatPhotoPath } from '../data/secretariatPhotos';
import JusticeReveal from './JusticeReveal';
import './CommitteeDetail.css';
import './Resources.css';

const JusticeJet = lazy(() => import('./JusticeJet'));

const JUSTICE_PARTICLES = Array.from({ length: 18 }, (_, index) => ({
    left: (index * 61 + 17) % 100,
    top: (index * 37 + 9) % 100,
    duration: 18 + (index % 7) * 4,
    delay: -((index % 9) * 2.4),
    drift: ((index % 5) - 2) * 26,
    scale: 0.55 + (index % 4) * 0.2
}));

const JUSTICE_IMPACT_SMOKE = [
    { a: '-120deg', d: '9vw', dl: '0.04s' },
    { a: '-78deg', d: '13vw', dl: '0.1s' },
    { a: '-44deg', d: '10vw', dl: '0.02s' },
    { a: '-150deg', d: '7vw', dl: '0.14s' },
    { a: '-102deg', d: '15vw', dl: '0.18s' },
    { a: '-60deg', d: '12vw', dl: '0.22s' }
];

const JUSTICE_IMPACT_SPARKS = [
    { a: '-160deg', d: '30vw', dl: '0s' },
    { a: '-135deg', d: '34vw', dl: '0.03s' },
    { a: '-112deg', d: '27vw', dl: '0.01s' },
    { a: '-90deg', d: '37vw', dl: '0.05s' },
    { a: '-68deg', d: '30vw', dl: '0.02s' },
    { a: '-45deg', d: '33vw', dl: '0.04s' },
    { a: '-22deg', d: '26vw', dl: '0.06s' },
    { a: '18deg', d: '21vw', dl: '0.03s' },
    { a: '-100deg', d: '41vw', dl: '0.08s' },
    { a: '-72deg', d: '38vw', dl: '0.07s' }
];

const CommitteeDetail = () => {
    const { committeeId } = useParams();
    const isIndia = committeeId === 'indian-committee';
    const isJustice = committeeId === 'justice-committee';
    const prefersReducedMotion = typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [flickerOn, setFlickerOn] = useState(false);
    const [justicePhase, setJusticePhase] = useState(prefersReducedMotion ? 'settled' : 'idle');
    const [justiceThemed, setJusticeThemed] = useState(prefersReducedMotion);

    useEffect(() => {
        if (!isIndia) return;
        if (typeof window === 'undefined' || !window.matchMedia) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const cycle = 4500;
        const windows = [
            [1800, 1890],
            [1980, 2070],
            [2160, 2250],
            [2340, 3240],
            [3330, 3420],
            [3510, 3600],
        ];

        const timers = [];
        let cancelled = false;

        const runCycle = () => {
            if (cancelled) return;
            windows.forEach(([start, end]) => {
                timers.push(setTimeout(() => { if (!cancelled) setFlickerOn(true); }, start));
                timers.push(setTimeout(() => { if (!cancelled) setFlickerOn(false); }, end));
            });
            timers.push(setTimeout(runCycle, cycle));
        };

        runCycle();

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
        };
    }, [isIndia]);

    useEffect(() => {
        if (!isJustice) return undefined;
        if (typeof window === 'undefined' || !window.matchMedia) return undefined;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const timers = [];
        let cancelled = false;

        const schedule = [
            [1000, () => setJusticePhase('pass1')],
            [1750, () => setJusticeThemed(true)],
            [3300, () => setJusticePhase('reveal')],
            [4400, () => setJusticePhase('pass2')],
            [6450, () => setJusticePhase('impact')],
            [8600, () => setJusticePhase('settled')],
        ];

        schedule.forEach(([delay, run]) => {
            timers.push(setTimeout(() => { if (!cancelled) run(); }, delay));
        });

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
        };
    }, [isJustice]);

    const justiceCrashed = isJustice && justiceThemed;
    const justiceArmed = justicePhase !== 'idle';
    const rootRef = useRef(null);

    useEffect(() => {
        if (!isJustice || typeof window === 'undefined') return undefined;
        const root = rootRef.current;
        if (!root) return undefined;
        const measure = () => {
            const logo = root.querySelector('.committee-detail-hero__logo-wrapper');
            if (!logo) return;
            const rect = logo.getBoundingClientRect();
            root.style.setProperty('--justice-impact-x', `${rect.left + rect.width / 2}px`);
            root.style.setProperty('--justice-impact-y', `${rect.top + rect.height / 2}px`);
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [isJustice]);

    useEffect(() => {
        if (typeof document === 'undefined') return undefined;
        if (justiceCrashed) document.body.classList.add('is-justice-crashed');
        else document.body.classList.remove('is-justice-crashed');
        return () => document.body.classList.remove('is-justice-crashed');
    }, [justiceCrashed]);

    const committees = {
        'general-assembly': {
            name: 'DISEC-ECOFIN Joint Committee',
            shortName: 'DISEC-ECOFIN',
            logo: '/committees/Logos/disec-ecofin-2027.png',
            directors: [
                { name: 'Varenya Shekhar' },
                { name: 'Kiaan Uppal' },
                { name: 'Neil Navin Verma' }
            ],
            additionalDirectors: ['Saayesh Aggarwal'],
            email: 'ga27.smun@gmail.com',
            bgGuide: '/background_guides/disec-bg.pdf',
            procGuide: '/procedural_guides/disec-proc.pdf',
            agenda: 'Addressing the Proliferation of Lethal Autonomous Weapons Systems and the Restructuring of the Global Economic and Security Order.',
            freezeDate: '22nd April, 2040',

            writeup: [
                `"Let us call them what they are: killer robots. Machines selecting and engaging their target and taking a life - without human control in judgment. That is morally repugnant. It is politically unacceptable. And it must be banned by international law." - António Guterres`,
                `Midnight: a horde of autonomous drones crosses an international border. No pilot controls their movement. No human operator selects their targets. By sunrise, an entire city has lost power. Hospitals are struggling to operate. Emergency lines are flooding. Public services? Practically gone.`,
                `A private defence corporation manufactured the weapons. Their operating systems were developed somewhere else. Their deployment cannot be accurately attributed to any government. Each party denies responsibility. Lives lost, people killed, and an act of war inked into the history books, yet the global community has no one to hold accountable.`,
                `Welcome to a new age of war.`,
                `Over the past two decades, the proliferation of Lethal Autonomous Weapons Systems, or LAWS, has further widened the already gaping disparities in the military capabilities and economic power between different countries. Past that, the relationship between those factors and national sovereignty has been fundamentally altered. The size of a state's armed forces and the strength of its conventional arsenal no longer define its ability to wage war.`,
                `Increasingly, this ability is defined by the state's access to advanced semiconductors, computational infrastructure, artificial intelligence, and the corporations that control them. Institutions such as the General Assembly, designed to govern warfare and economic cooperation, now face a challenge they were never meant to confront, and in that, the Special Joint Session of the First and Second Committees of the General Assembly is called to action.`,
                `However, keeping the grave impacts of lethal autonomous weapons systems in mind, there is still no internationally agreed-upon definition of the same.`,
                `Whilst none of this has occurred suddenly, in 2023 the UN Secretary-General and President of the International Committee of the Red Cross requested that states negotiate and complete, by 2026, an internationally binding agreement to regulate autonomous weapons. The UN General Assembly approved this in December 2025, with 164 states in favour, 6 opposed and 7 abstaining (Resolution 80/57). Despite this, in November 2026, states convened in Geneva under the Convention on Certain Conventional Weapons and failed to agree to begin negotiations on an internationally binding regulation. Furthermore, World Military Expenditure had already reached an all-time high of USD 2,887 billion in 2025, and around two-thirds of the world's most advanced chip manufacturing facilities were situated in Taiwan. While technology and military expenditure continued to increase, regulation had not kept pace.`,
                `Within ten years, significant changes had occurred. In 2030, the world witnessed, for the first time, large-scale warfare predominantly fought by autonomous weapons. Entire battles were decided within hours by drone swarms and AI-led attacks. Again, diplomatic efforts were renewed. Nonetheless, by 2032, negotiations to regulate autonomous weapons had stalled. States disagreed over the appropriate level of human oversight, and major military powers refused to accept regulation. Moreover, in 2034, a worldwide semiconductor shortage halted manufacturing. Consequently, export controls exploded, and import-reliant economies suffered. Finally, in 2036, non-state defence companies had become more influential than ever in a country's security. Indeed, some states relied on just one company to both manufacture and manage their autonomous infrastructure. Later, in 2038, an autonomous weapon-related event triggered an international diplomatic crisis. To date, however, no one has been held accountable.`,
                `"We are now dangerously close to crossing a moral red line: the autonomous targeting of humans by machines." - António Guterres, UN Secretary-General (joint statement with the ICRC, August 2026)`,
                `Today, a small number of states and non-state actors dominate the supply of microchips, computing, and strategic minerals. Other states are then forced to borrow money to buy these goods to avoid being left behind. Developing economies face a particularly tough decision. They can either engage in costly arms competition to acquire weaponry, or risk both strategic obsolescence and economic dependence by repeatedly borrowing from a limited number of providers.`,
                `This has greatly undermined traditional understandings of deterrence. Equally, the boundary between economic and security spheres has become increasingly indistinct. Against this background, the General Assembly has organised a special combined session of its First and Second Committees. In this session, delegates are expected to debate appropriate regulations for autonomous weapons, methods for holding individuals to account for any illegal damage caused by such weapons, the reasons for highly centralised control of key technologies, and the expanding role non-state entities play in warfare. The global economic situation should also be analysed. Although the General Assembly can offer suggestions, it has neither the authority to apply sanctions nor to authorise the use of force, so proposals must be workable and achievable to gain widespread acceptance.`,
                `"Let us call them what they are: killer robots. Machines selecting and engaging their target and taking a life - without human control in judgment. That is morally repugnant. It is politically unacceptable. And it must be banned by international law." Today, these words ring louder than ever.`,
                `Concern has grown about a future in which machines, not humans, decide who lives and who dies. Today those machines are no longer a warning but a reality. Thus it is now up to you to decide whether this power should remain highly centralised or be governed by universally applicable regulations.`
            ]
        },
        'humanitarian-committee': {
            name: 'Intergovernmental Committee on Refugees (ICR)',
            shortName: 'ICR',
            logo: '/committees/Logos/icr-humanitarian-2027.png',
            directors: [
                { name: 'Divispruk Kapoor' },
                { name: 'Aryav Sachan' },
                { name: 'Avyukt Prasad' }
            ],
            additionalDirectors: ['Diya Aggarwal'],
            rapporteur: 'Asmi Chaudhary',
            email: 'icr27.smun@gmail.com',
            bgGuide: '/background_guides/humanitarian-bg.pdf',
            procGuide: '/procedural_guides/humanitarian-proc.pdf',
            agenda: 'Addressing the emergency measures for the rescue and protection of civilians and refugees fleeing persecution in Nazi-occupied Europe',
            freezeDate: '1st May, 1943',

            writeup: [
                `"None of those taken away are ever heard of again." From the Joint Declaration by Members of the United Nations, the wartime alliance, 17 December 1942.`,
                `A civilisation is not defined by its written law, or by its successful battles, but rather by the life its people live. In the spring of 1943, Nazi-occupied Europe had become an overwhelming humanitarian disaster which no government can claim to have overlooked. Although the Allied Joint Declaration of 17th December 1942 formally recognised and condemned the systematic killing of the Jews in Europe, condemnations alone cannot bring about the rescue of lives. The situation at hand represents a unique crisis of persecution without boundaries, one in which life itself has become a privilege rather than a right.`,
                `In the occupied territories, Jews are being systematically stripped of their rights, driven out of their homes and sent "East" to be "destroyed". Roma, people with disabilities, Polish civilians and political prisoners are also subjected to relentless persecution. Their homes, rights and property are being systematically removed, and they are forced into overcrowded ghettos and made to work under difficult circumstances.`,
                `The Warsaw Ghetto Uprising, which began on 19th April 1943, speaks to the desperation of those being deported, for whom there was no guarantee whatsoever. The question the world now faces is whether the last chances to rescue the victims of persecution will be taken in time.`,
                `As of 1st May, 1943, Hague Convention IV of 1907 obliges every occupying power to respect the lives, family honour, property as well as religious convictions of civilians, and forbids pillage and collective punishment. Under the military occupation of the Nazis, Germany answered these obligations with the destruction of Lidice, the execution of hostages, the plunder of occupied nations and the deportation of communities. Under the mandates of the Geneva Convention of 1929, humane treatment for prisoners of war was mandatory, yet despite this Soviet prisoners died in enormous numbers in German captivity and were denied protection on the pretext that their government was not a party to the convention.`,
                `For those who manage to flee, the law offers little and governments have offered scarcely more. Refugee conventions of 1933 and 1938 have been ratified by only a handful of states, and even within them not a single nation is bound by a general duty to open its doors. Following 17 December 1942, Allied governments condemned the extermination of Europe's Jews before the world, and yet four months later the Bermuda Conference closed without announcing a single substantial measure of rescue. Germany, for its part, continues to insist that its persecution of Jews is an internal matter.`,
                `This committee is thus faced with two failures: that of a regime that is lawless, and that of an international community which has condemned atrocity far more than it has sheltered its victims. Delegates are required to identify what is already against the law, what is not covered by the law and what has not been done by their own governments. The question before the committee is: will you help make a change, or let this be another committee of debating solutions without consensus?`,
                `The declaration has been signed, the doors are still shut, and the trains are still running. The next move is yours, delegates: will you find a way out for those still waiting, or add another promise to the pile?`
            ]
        },
        'un-security-council': {
            name: 'United Nations Security Council (Futuristic)',
            shortName: 'UNSC',
            logo: '/committees/Logos/unsc-2027.png',
            directors: [
                { name: 'Kanav Rakheja' },
                { name: 'Ishaan Kapoor' }
            ],
            additionalDirectors: ['Agastya Krishna Kumar', 'Ayaan Bharadwaj'],
            email: 'unsc27.smun@gmail.com',
            bgGuide: '/background_guides/unsc-bg.pdf',
            procGuide: '/procedural_guides/unsc-proc.pdf',
            agenda: 'The Question of Malacca',
            dateOfConvening: '31 Jul 2031',
            freezeDate: '27 Dec 2026',
            doubleDelegate: true,

            writeup: [
                `Seldom have the ambitions of men been confined to their own shores. Rarely have they been tempered by the inadequacy of their means. And throughout history, many an aspiring Caesar has sought to extend the writ of their authority beyond the confines of their jurisdiction. Rajendra Chola in 1025; the Ming Dynasty in 1405; Albuquerque in 1511; the Dutch in 1641; the British in 1819: littered is the seabed along the Strait of Malacca with the remnants of empires long departed. History, the saying goes, tends to repeat itself. The Question of Malacca is no exception.`,
                `Much has changed in the intervening centuries: never has one nation's prosperity depended so heavily on another's as it does now. Yet integrating these nations' economies has done little to reconcile their sovereigns' ambitions. Wealth, fuel, and sustenance flow, or perhaps flowed, through the Strait. This sliver of sea, compressed to less than three kilometres wide at a point, carries nearly a quarter of the world's seaborne trade. The very dependence that ought to restrain the great powers now tempts them. For India, the Strait lies at the doorstep; for China, it is the door. Britain's Admiral Fisher counted Singapore, at its mouth, among the five keys that "lock up the world". Yet for Indonesia, Malaysia and Singapore, the Strait is neither door nor key. It is home.`,
                `Peace is a rare guest in a home cursed to serve as the thoroughfare of the world's riches. Whether by fortune or misfortune, geography has bestowed upon these nations an inheritance of both the privileges of maritime commerce and the perils of its contention. For there is considerable power in possessing that which others cannot afford to be denied. The authority to shut the door, which to one sovereign may constitute an assurance of security, presents to another the prospect of a siege.`,
                `The year is 2031. From the shores of Arabia to the western Pacific, waters that once bore the riches of nations now bear their armaments. The assurances of international law grow ever more distant as the threat of war draws nearer. Off the Andaman and Nicobar Islands, through the Strait and into the South China Sea, the merchantman finds himself at the mercy of contentions to which he is seldom a party. Somewhere, thousands of miles inland, a furnace awaits its fuel, a factory its consignment, and a family its sustenance. None need lie within the range of a naval gun to fall victim to its discharge.`,
                `It is against this backdrop that the United Nations Security Council convenes on the 31st of July, 2031. Before it lies a question that Rajendra Chola answered with a fleet and Albuquerque with a fortress: the question of the Strait of Malacca. The Council must now ask not merely who can command this passage, but by what right, for whose benefit, and at whose expense.`
            ]
        },
        'indian-committee': {
            name: "The President's Special Session of the Lok Sabha",
            shortName: 'Lok Sabha',
            logo: '/committees/Logos/lok-sabha-2027.png',
            logoFlicker: '/committees/Logos/lok-sabha-red-2027.png',
            directors: [
                { name: 'Adidev Singh' },
                { name: 'Auraj Razdan' },
                { name: 'Ruhaan Raj Gaggar' }
            ],
            additionalDirectors: ['Ishaan Sharma', 'Ameyavikrama Rathi'],
            email: 'loksabha27.smun@gmail.com',
            bgGuide: '/background_guides/lok-sabha-bg.pdf',
            procGuide: '/procedural_guides/lok-sabha-proc.pdf',
            agenda: 'Classified',
            freezeDate: 'Classified',

            writeup: [
                `"हर बात और हर राज़ सबको बताना ठीक नहीं, अपनी दुनिया को थोड़ा छुपाकर रखना भी एक कला है।"`,
                `The citizens. The children. The families. Something is coming. Bharat is in danger.`,
                `Our founding fathers warned us of this. We have never seen anything like this before. The threat to our sovereignty, and the future of Bharat are growing second by second.`,
                `They will tear us apart. Brick by brick, our sovereignty, the very stability of our country is being deconstructed. However, remember this, delegates. This threat the Union faces, if not dealt with, will wipe India off the map. India has seen many threats in her time, all of which scared us far less than this one.`,
                `Outwardly, the passageways of Parliament are deserted. Within, the atmosphere contains the metallic tang of height and the whispering sense that something, somewhere beyond the end of the wire, is starting to stir.`,
                `The President has called upon you. You, the parliamentarians, guardians of The Indian Union, must answer this call. For your motherland, for the citizens and millions of families living in fear, you must provide hope. The hope that our nation will stand once again. Be well delegates, we shall see you in The President's Special Session of the Lok Sabha.`,
                `Fight. Argue. Protect.`,
                `The clock is ticking, parliamentarians.`,
                `Until April!`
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
            email: 'dotw.intersmun27@gmail.com',
            bgGuide: '/background_guides/crisis-bg.pdf',
            procGuide: '/procedural_guides/crisis-proc.pdf',
            agenda: 'The War of the Roses',
            freezeDate: '11th March, 1461',
            writeup: [
                `"It is not the thorns that kill you, but the hand that offers the stem."`,
                `Background:`,
                `Dispatch I: St. Albans, 1455. The Battle of St. Albans has ended in Yorkist victory. King Henry VI is dangerously close to having to bow down from his own throne, facing the might of the scion, Richard, Duke of York, who is questioning his ability to govern his subjects and control the nature of his nobles. Listen carefully, for you might hear the waves crashing against the Heaven-sent Henry. The British Sea stands noble and proud, perhaps hiding more than a simple quarrel among houses in the soil preceding it.`,
                `Dispatch II: England, 1460. "Speak not of prisoners of war, for what are we all? Forever hold your tongue against the Crown or face a treacherous fall." Despite early Yorkist successes at Blore Heath, Duke Richard and allies are now forced into exile due to their crushing defeat at Ludford Bridge. Seizing this opportunity to reign in the realm, the Lancastrians condemn their opponents at the Coventry Parliament. But delegates, do you hear it? Victory is calling. The question is, did you have the courage to answer? The Yorkists return, vanquishing the Lancastrians at Northampton in June and taking Henry VI into custody. The Act of Accord recognises Richard as the successor of the throne, disregarding the King's son. Queen Margaret however, does not agree.`,
                `Dispatch III: 3:56pm. England, 1461. With the Lancastrians securing victory at Wakefield, the Duke of York and his son Edmund's lives have been claimed. One. Two. Three. The Three Men's Morris, but one is left. The Yorkist cause lives on under Edward, Earl of March, who has won at Mortimer's Cross. Following the second Battle of St. Albans, Henry VI was rescued by Queen Margaret's forces. The winding streets of London seem to be as confusing as the town's changes in allegiance, leading the Lancastrians to failure as they try to prevent Edward's advance. Nine days ago, Edward IV was proclaimed as the King of England. The Crown found a new head. But has England found its King?`,
                `Current Situation: Recovered from Lancaster Lines, to my Mother: I know I haven't written for ages. Oh, how I wish I could beg for your forgiveness for running away and everything you've had to endure since then. I wish I could repent for my follies and make all your problems disappear. But I had left home with a purpose and I write home for a reason.`,
                `While I may have thrown myself as a dutiful soldier into this war in my youthful naivety, I have come to realise that I am fighting over a throne that will never affect me. And I bide my time pondering a plethora of questions. Lancaster. York. Lancaster. York. Do either of them even deserve to rule? What is the right to rule? Is it a noble birthright, or the spoils of a victorious conqueror?`,
                `Word has reached that Edward of York is now King of England. The Lancasters have been hit hard this time, and there is no surety in what the future entails, both for us and the Realm. What I am certain about is that peace is nowhere on the horizon in this long, long night. To me, it seems that this conflict is never ending. The tides shift daily, and drown more and more of us; mere pawns in the great game being played.`,
                `The bloodshed which has consumed this kingdom for the past six years is far from over. I pray that the Lord watches over us all, and that I may one day return home to you when this wretched war has finally come to an end. Glory to the rightful King, Paul.`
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
            directors: [
                { name: 'Madhav Gopal Kamath' },
                { name: 'Aashi Chaure' }
            ],
            additionalDirectors: ['Ananya Bharadwaj', 'Hardika Roy'],
            email: 'orderoftheazuredragon27.smun@gmail.com',
            bgGuide: '/background_guides/csc-bg.pdf',
            procGuide: '/procedural_guides/csc-proc.pdf',
            agenda: "The Council of the Qing Emperor reckoning with the Taiping Heavenly Kingdom Rebellion",
            freezeDate: '25th May, 1856',
            writeup: [
                `"I, by the will of God and the Holy Will of the Heavenly Brother Jesus, have descended to the world as the only true God of all nations."`,
                `Nanjing, the empire's heart, lies at the mercy of a fever-dreaming heretic who claims to be the brother of Christ. The imperial reserves bleed and the once invincible banner armies rot outside the rebel walls. For years, Beijing treated the rebellion like a mere nuisance, something that would die down with the course of time. Now, as the Yangtze river runs red and the empire's richest provinces are torn from its grasp, members of the Qing Council are faced with a spine-chilling question: is a dragon without wings just a snake?`,
                `But Nanjing was just the symptom. The disease was years of economic injustice, imperial excesses, inter-ethnic rivalry, and dissatisfaction with the Qing Government. This cauldron of restlessness has been harnessed by Hong Xiuquan, once a poor Hakka schoolteacher but now the leader of the Taiping Heavenly Kingdom, a religiopolitical movement formed from the unholy union of Christian teachings, Chinese traditions and Xiuquan's delusions: 天王 he calls himself, the Heavenly King; the pretender to the throne; the so-called brother of Jesus Christ; the second son of God.`,
                `Yet, the Taiping are far from the empire's sole concern. The Nian movement across the north and the new Panthay Rebellion in Yunnan have further stretched the Qing authority across all provinces; and following the Opium War, the British hold Hong Kong. As the Order struggles to juggle these developments, it is the decisions of its members that shall truly determine the fate of the dynasty.`,
                `The Order of the Azure Dragon is hence convened, and on the shoulders of its members lies the hope of a nation. Delegates will represent the Qing Emperor's advisors, generals, nobles and courtiers; and have one aim above all: the preservation of empire.`,
                `Members of the Order, you come to Beijing not to relitigate past pettinesses, but to chart a course for the future. The committee will oscillate between crises, from famines to fighting, from raids to rebellions, delegates will face constant disruptions, with entire civilisations at risk. Questions abound, from the truth of the Heavenly Kingdom to the persistence of empire, and secrets shall escape the shadows when viewed through mirrors. At the confluence of worlds ancient and modern, of the spiritual and the technological, who can one trust but oneself?`,
                `They claim that Heaven has a son, but gods were never meant to walk amongst men. 王侯将相宁有种乎`
            ]
        },
        'specialised-committee': {
            name: 'Artemisia Atomic Cabinet',
            shortName: 'Artemisia Atomic Cabinet',
            logo: '/committees/Logos/artemisia-atomic-cabinet-2027.png',
            directors: [
                { name: 'Aarav Mishra' },
                { name: 'Kartik Mishra' },
                { name: 'Arnav Gupta' }
            ],
            additionalDirectors: ['Adya Malhotra', 'Anirudh Nair'],
            email: 'aac27.smun@gmail.com',
            bgGuide: '/background_guides/senate-bg.pdf',
            procGuide: '/procedural_guides/final-proc.pdf',
            agenda: 'The Chernobyl Tragedy (Formulating a Decisive Response to the Disaster while Upholding the Integrity of the Socialist Union and Soviet Hegemony in Eastern Europe alongside Resisting Pressure from the West)',
            freezeDate: '28 April 1986',

            writeup: [
                `"Unbreakable Union of Freeborn Republics, Great Russia has Welded Forever to Stand!"`,
                `As the peaceful spring of April 1986 falls upon Eastern Europe, an unknown catastrophe erupts in a certain province of the Soviet Republic behind the Iron Curtain which now splits Europe. It is the twenty-sixth day of the month of April, and during what should have been a normal safety check like any other, Reactor Number Four of the V.I. Lenin Chernobyl Nuclear Power Plant experiences an explosion of unparalleled proportions. Its one-thousand ton steel and concrete cover is blasted right off its foundations, transforming its greatest achievement in the field of atomic power into a giant furnace blazing through the night skies of Ukraine. Pripyat, once considered a perfect example of a socialist town, boasting its bright future with the peaceful use of atomic energy, now suffocates beneath the unseen cloud of burning graphite and radioactive waste. With its core still ablaze and out of control, the Kremlin finds itself faced with its most severe peacetime crisis yet.`,
                `Over forty-eight hours later, the full weight of the catastrophe comes weighing upon the Kremlin's shoulders. Yesterday, on April 27, tens of thousands of residents of the city of Pripyat were abruptly herded onto endless convoys of buses and told to pack for supposedly a mere three days, though they would be leaving behind a city that may never be inhabited again, even as officially Moscow remained completely silent before the Free World. Now, the wall of secrecy that has shielded the Soviet system for decades has been shattered by radiation alarms ringing over a thousand kilometres away at Sweden's Forsmark Nuclear Power Plant. The serene spring winds drifting across Ukraine, Belarus, and the satellite states of the Warsaw Pact have turned into a silent theatre of rising Geiger counters, poisoned soil and spreading panic. As the monstrous cloud of radioactive fallout stretches westwards across the Iron Curtain, the very survival of Soviet authority hangs by a razor's edge, held together only by an exhausted cohort of firefighters, scientists, and soldiers who must hurl themselves into the glowing ruin and bleed for every last hour of containment. The Union may proclaim itself to be unbreakable in the face of adversity, but perhaps this would not be true for too long. Failure of containment would lead to a fall in Moscow's credibility on the international stage. In the face of mounting pressure, the disaster may very well prove to be the final nail in the Soviets' coffin.`,
                `On the other side of the Iron Curtain, the Western world led by the United States monitors the ominous silence with great curiosity, knowing very well that the rival which they have sworn to destroy stands fatally wounded. Urgent diplomatic inquiries from Stockholm, Washington, and Western European capitals remain unanswered, as they scramble to turn their satellites towards Ukraine. Meanwhile, the Socialist Republic's own foundations are already fragile, with Gorbachev's young reforms of glasnost and perestroika still untested, Warsaw Pact allies growing quietly restless, and the state struggling under years of economic stagnation alongside the draining war in Afghanistan.`,
                `Delegates of the Artemisia Atomic Cabinet shall step into the shoes of the Republic's most influential political figures, nuclear physicists, KGB chiefs, and military commanders, alongside key Eastern Bloc figures carefully navigating the fine line between loyalty and survival. Every speech given, every action taken in committee may determine whether the Glorious Communist Hammer and Sickle continues to fly over the Kremlin or whether the red banner collapses beneath the weight of its own secrets. As the exposed core continues to burn in Ukraine and Western pressure mounts by the hour, delegates must navigate not only an unprecedented atomic emergency, but the treacherous corridors of the Politburo, where ambition, ideology, and desperation collide, while dealing with all crises that build up over time. Will you contain the fire and preserve the Union, or be the reason for its final collapse?`,
                `До победы! The Executive Board.`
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
            email: 'justice27.smun@gmail.com',
            bgGuide: '/background_guides/justice-bg.pdf',
            procGuide: '/procedural_guides/justice-proc.pdf',
            agenda: 'Checking legality of Operation Enduring Freedom following the September 11 attacks (Use of force by United States Of America against Afghanistan)',
            freezeDate: '15th November, 2001 (Progressive Date)',
            writeup: [
                `"When the world sleeps, Justice awakens."`,
                `"A second plane hit the second tower; America is under attack." The dust has not yet settled over Manhattan, Washington is not done mourning, but war does not wait for deaths. Just over two months have passed since the morning of September 11th, when a mere four hijacked commercial planes destroyed American pride and the illusion of American invulnerability by bringing down the World Trade Towers as well as the Pentagon. The attack claimed the lives of over three thousand people who thought they would see tomorrow. The men responsible belonged to Al-Qaeda, a network of terrorists led by Osama bin Laden, who were being provided shelter in the Graveyard of Empires under the control of the Taliban.`,
                `The United States, in return, demanded the surrender of Bin Laden. But when they did not comply, the United States and the United Kingdom launched Operation Enduring Freedom on 7 October 2001, with the aim of bringing the Taliban network down by striking targets across Afghanistan, invoking their right to 'self-defence'. It had begun setting its sights on dismantling Al-Qaeda and removing the Taliban regime that had provided its sanctuary. Yet, beneath the declarations of counterterrorism and fancy patriotic speeches, more action is being taken than any charter or law ever authorised. Was this necessary and proportionate, or was it a war launched without the legal permission it claimed? By 13 November, the Taliban had lost Kabul to the Northern Alliance, and the question was being answered on the ground before any court could ask it.`,
                `The battlefield is no longer about territorial passes but about something far greater and bigger: societal expectations, newfound patriotism, economic growth and a newfound self-destructive drive to win. For the United States, the terror of 9/11 has become a campaign abroad, under growing foreign criticism over whether it went too far with its attacks, with no leadership to replace the one it is bringing down. Afghanistan stands divided and stripped of a functioning state, with more than twenty years of war behind it since the Soviet invasion of 1979. Both sides are certain they are right. Neither has yet been made to prove it.`,
                `To address this sensitive issue, 'The Taliban Tribunal' has been conceived. Amidst the ongoing conflict, the advocates will be divided into prosecution and defence, where they will step into the shoes of prominent figures who are held responsible for their actions. Though not lawyers by profession, each one of them acts as an advocate, as they must uphold the spirit of law, follow charters and state articles, and fight for what they believe is the right path. But not everything will be straightforward along the way; they must navigate through twists and turns that will keep them thinking on their feet. As they progress with their task of putting forward and defending accusations, along with questioning accountability, they must also answer the question about Afghanistan's future. But not everything can be solved by citing articles; the advocates must also carry forward and deal with the high-stakes war they are in, and amidst this, they must set an example for how to deal with any such conflicts in the future.`,
                `Now it is in the hands of the advocates: missiles still fall on one side of the world while arguments rise on the other. The battlefield wants a winner, but the courtroom demands a reason. Which of the two will history remember? In pursuit of justice, Executive Board.`
            ]
        },
        'unca-journalism': {
            name: 'Foreign Press Association in Berlin (VAP)',
            shortName: 'VAP',
            logo: '/committees/Logos/unca-journalism-vap-2027.png',
            directors: [
                { name: 'Sharadha K.V.' },
                { name: 'Aaliya Kapil' },
                { name: 'Disha Karmakar' }
            ],
            additionalDirectors: ['Jaidev Vikas Dhoot', 'Praanya Nath'],
            email: 'fpab27.smun@gmail.com',
            bgGuide: '/background_guides/unca-journalism-bg.pdf',
            procGuide: '/procedural_guides/unca-journalism-proc.pdf',
            agenda: [
                'Examining the Weltbühne Trial, with a Special Emphasis on the Role of Investigative Journalism in Exposing State Secrecy and the Rise of Nazism in Germany',
                'Reporting the Conference'
            ],
            freezeDate: '23 November, 1931',

            writeup: [
                `"Things are about to happen here that horrify me, and the most horrible part of it is that the people around me seem not to see the danger. They are struck with blindness."`,
                `1931. In the shadow of the First World War, a wounded nation lies. But what the world doesn't know yet is that defeat, like victory, is fleeting and fragile. Behind the humiliation of the Treaty of Versailles lies a fatherland that refuses to surrender. Slowly, but surely, with a deadly conviction, the rise of a Reich anew has begun. Your silence will not save you, for when they come for you, there will be no one left to speak.`,
                `Carl Ossietzky of the prominent weekly Die Weltbühne, and Walter Kreiser, have just been convicted of treason and sentenced to 18 months' imprisonment for their "Stormy Matters from German Aviation", exposing the covert activities of a waning democratic government in violation of the Treaty of Versailles using civilian fronts. This conviction is, however, but a zephyr amid the epochal whirlwind that threatens to uproot a republic already being crushed by the weight of its own principles.`,
                `The Weimar Republic, founded on unsteady ground, is at its weakest. Versailles, hyperinflation, and now the Great Depression have already pushed the republic to its knees. Perhaps it cannot afford yet another cause célèbre to plague the string of innumerable coalition governments that have tried to hold a flimsy grip on the erstwhile mighty Kaiserreich.`,
                `Elsewhere, the Boxheim papers have been revealed to you, delegates, members of the Foreign Press Association in Berlin. Drafted by Werner Best, they detail a plan for a violent takeover of power by the Nazis in the event of a communist uprising. The decision of what to do with this intelligence rests in your hands. If not exposed, the coup might succeed and initiate one of the darkest periods in human history. But the Weltbühne trial is enough evidence of what happens when state secrets are exposed. As the wheels of history turn in unprecedented ways, your decisions determine the direction in which it moves. This committee demands not just scathing rhetoric and precise argumentation, but the ability to work in the shadows using directives and communiques. As a journalist, you hold the most valuable currency of any century: information.`,
                `The tragedy of Nazi Germany is well documented in history. But it is for you to determine whether this was a tragedy because it didn't have to end this way, or because it was always going to end this way.`,
                `Committee Plan: The FPAB journalists' various committee sessions will be divided into writing sessions and crisis sessions. During writing sessions, the journalists will be expected to work on their allotted article pieces. In crisis sessions, journalists will need to deliberate and debate the crisis at hand, and will need to come up with solutions for the same.`,
                `Agencies & Biases: Every journalist is allotted a news agency, which becomes their portfolio for the rest of the conference. When discussing the political spectrum, we're looking at the range of political opinions, from left to right. Some agencies have a bias based on where they fall on this spectrum. For example, left-leaning agencies often support progressive ideas like government involvement in healthcare or climate action; a well-known example of a left-leaning agency is CNN. On the other hand, right-leaning agencies tend to support more traditional views, like limited government and free-market policies; Fox News is a good example of a right-leaning agency. Journalists are obligated to adopt the bias of their news agency throughout reporting and committee sessions, which depends on several factors such as ownership, political affiliations, and the country in which their news agency is based. Delegates are required to exhibit their understanding of their news agency's bias in committee through article submissions as well as the arguments put forth by them during crisis discussions. Admitting one's bias goes against the ethics of journalism; hence, no news agency can ever own up to being prejudiced, which provides news agencies a nuance most other portfolios lack.`,
                `Tentative Article Types: Over the three days of the conference, journalists will be mandated to compose a myriad of articles of varied kinds, which shall be ascribed in the Background Guide. A few examples of the same are: Position Papers (also referred to as Pre-Conference Submissions), Feature pieces, Analytical and Counter-Analytical pieces, Opinion Editorials, Press Conference critiques, Beats, Case Studies, Miscellaneous articles (which may encompass Satires, Found Poems, Collaborative pieces, Short Stories, among others), etcetera.`,
                `Press Conference: Journalists also have the unique opportunity to conduct press conferences, where they interrogate the delegates of their allotted sub-committees. Here, they possess the power to hold the delegates accountable, voicing those who never dared to speak against. By posing critically thought-out questions on pertinent issues, delegates eventually succumb to the power of the press. Journalists are expected to garner solidarity towards their bias through the press conference proceedings and gather information to help them craft a pristine press conference critique. Adequate research is a must.`,
                `Newsletter and Blog: Three newsletter editions are published during the course of SMUN, each of which includes media chosen based on their proficiency. Furthermore, every submission received by the Executive Board is posted on the committee blog to ensure that all delegates can review one another's work.`,
                `Crisis: The FPAB possesses its own crises, in which journalists take part. There will be sudden twists and breaking news, and you'll need to respond quickly, using your wits and teamwork to cover the story, strictly within the committee. Delegates must keep in mind their agency bias and must be on good terms with current affairs. Journalists are expected to engage in debate while coming up with solutions to tackle the crisis through means of diplomacy, discussions, and perhaps intuition.`,
                `Collaborative Pieces: Collaborative pieces are an interface where all the organs of the Correspondents' Association come together. Journalists, photographers, and cartoonists integrate their skills to create one striking piece. Based on the content provided within the journalists' articles, cartoonists and photographers illustrate and embed appropriate caricatures and images, respectively. Moreover, it must be noted that these collaborations can be incorporated within any article type that the journalists are assigned to write.`
            ]
        },
        'unca-photography': {
            name: 'United Nations Correspondents Association - Photography',
            shortName: 'UNCA-P',
            logo: '/committees/Logos/unca-photography-2027.png',
            directors: [
                { name: 'Sara Afzal' },
                { name: 'Tabitha Thomte' },
                { name: 'Aditi Rajyalakshmi' }
            ],
            additionalDirectors: ['Aradhita Mittal', 'Isabelle Paiva', 'Nitya Sarkar'],
            email: 'uncap27.smun@gmail.com',
            bgGuide: '/background_guides/unca-photography-bg.pdf',
            procGuide: '/procedural_guides/unca-photography-proc.pdf',
            agenda: 'Lens of Legacy: Capturing Debate, Diplomacy and Decision',

            writeup: [
                `As photographers of the conference, delegates of UNCA-P play a pivotal role in shaping the conference experience. Photographers at SMUN will be embedded in various committees throughout the conference and will have to perform tasks that challenge their creativity and photography skills in many different aspects. For each task, delegates will report to their allotted committee rooms, observe the ongoing debates and interactions and ultimately capture the moments that immortalise the conference long after it has concluded. All the photographs captured must be accompanied by a suitable caption that is representative of their agency's values, ideologies, perspectives and political interests. Alongside photography, committee crises and joint workings with the other branches of UNCA, namely the cartoonists and journalists, will encourage delegates to think on their feet, collaborate with others, and explore the power of media in shaping narratives and public perception.`,
                `Committee Structure: The sessions of the UNCA Photography Committee will fall into two categories, namely Photography and Crisis sessions. During Photography sessions, delegates will be required to work on their assigned tasks and develop submissions that align with their agency bias, testing their innovative and photographic skills. During Crisis sessions, photographers will apply these skills under high pressure circumstances while working as a team. Delegates will be presented with specific tasks that they must accomplish in order to succeed in the crisis.`,
                `Please note: Participants must possess and be able to operate a DSLR/SLR/Mirrorless camera to participate in the committee.`,
                `Tasks: Throughout the conference, delegates will be presented with several tasks that will test different aspects of photography. Each session will bring a different challenge; some tasks will require teamwork while others will be individual challenges that test delegates' creative abilities.`,
                `Captions: Captions act as a platform for all UNCA-P delegates as it enables them to share their unique perspective. These essentially allow each delegate to give a voice to their photographs and stories. Captions are mandatory for each picture (unless specified otherwise) and it should depict the delegate's ingenuity as they explore the image from unique perspectives. They must be concise and should summarise the picture in a relevant manner. Word limit varies depending on the task assigned.`,
                `Crisis: The crisis sessions are fast-paced sessions that demand swift execution. They are often inclusive of unexpected challenges and close collaboration with fellow members of the United Nations Correspondents Association. They test the delegate's ability to work under pressure and make ethical decisions under some restraints such as a tight deadline and unscheduled developments. The crisis sessions may require delegates to enter into an Unmoderated Caucus or a Round Robin.`,
                `Submissions: At the start of the committee, all delegates will be provided with a drive link for submissions. This drive will have sub-folders for each day, session and task. Photographs are to be uploaded on a Google Document along with their respective captions, after which they are to be uploaded on the drive. Submissions are to be made only on this drive; no submissions sent via email will be accepted. The photographers must adhere to the following procedure: Camera → Laptops → Google Doc → Google Drive → Day Folder → Session folder → Task folder → Upload Google Doc.`,
                `Agencies and Biases: Every delegate in the committee is assigned a news agency, and representing the agency is central to the role of the photographer. This requires all the delegates to study their agency's history, rivals and most importantly, its biases. This research will shape the delegates' photographs and captions. The bias may be political (left-leaning or right-leaning) or national. For example, let us consider a delegate representing the news agency of Fox News (United States of America), an outlet that is widely seen as right-leaning and pro-establishment in tone. They may choose to focus on delegates from the USA or close allies to capture moments that represent American leadership, strength and beliefs. The aim is to ensure that every agency's prejudice shows up in how they capture their pictures and frame them with captions that voice their bias, while keeping the core details accurate. A delegate who captures that voice convincingly is truly representative of their agency's essence in committee.`,
                `Press Conference: The Press Conference is a crucial part of SMUN where delegates from UNCA-Journalism and UNCA-Cartoonists are given the opportunity to question delegates from other committees. A committee-wise schedule for the Press Conference is given out to the delegates. Photographers are expected to remain attentive and capture and record intense moments like thought-provoking questions asked by UNCA delegates.`,
                `Rubric: Delegates will be marked on the following criteria: Composition; Quality & Focus; Caption, Research & Relevance; Timely Submission; Discipline; and other task-specific criteria.`
            ]
        },
        'unca-cartoonists': {
            name: 'Investigative Press Bureau on Covert Human Experimentation',
            shortName: 'UNCA-C',
            logo: '/committees/Logos/unca-cartoonists-ipb-2027.png',
            directors: [
                { name: 'Yehom Konwar Gogoi' }
            ],
            additionalDirectors: ['Abhigyan Lakhar', 'Amara Sangma', 'Vivasvaan Sharma'],
            email: 'uncac27.smun@gmail.com',
            bgGuide: '/background_guides/unca-cartoonists-bg.pdf',
            procGuide: '/procedural_guides/unca-cartoonists-proc.pdf',
            agenda: [
                'Uncovering Project MKUltra: Exposing State Secrecy, Clandestine Psychological Testing, Institutional Misconduct, and Media Suppression',
                'Covering the Conference via Political Cartooning'
            ],
            freezeDate: '11 June 1975',

            writeup: [
                `"The mind is your most powerful asset, but what if it wasn't yours to control all along? As the sun dawned on 11 June 1975, the world knew that the bald eagle had that same question for a long time..."`,
                `Against the backdrop of the Cold War, tensions between the superpowers were rising, turning the arms race into a struggle for successful covert espionage. Washington, fearing the Soviet Union's capabilities of psychological warfare, became increasingly paranoid about Moscow's interrogation techniques and alleged brainwashing. Fear of the communist regime surpassing the United States led them to develop their own programme for research regarding psychoactive chemical substances.`,
                `In April 1953, CIA Director Allen Dulles established Project MKUltra, a government-sponsored research programme aimed at studying human behaviour, memory, perception and psychological responses. However, what emerged constituted a series of non-consensual human experiments, the use of psychoactive drugs and a preposterous breach of research ethics. The research programme was no sudden lapse of judgement, but an extension of an idea that had years of development. The project's roots date back to the late 1940s, amid mounting concerns about Soviet and Chinese brainwashing. MKUltra built its foundation upon Project Bluebird (1950) and Project Artichoke (1951), the two CIA programmes predating it, employing clandestine experiments carried out in universities, hospitals and prisons.`,
                `Amidst silence from the CIA, a wave of investigations arose. Investigative journalism proved to be one of the only entities capable of perforating the secrecy of the agency. Despite being warned by CIA Inspector General John S. Earman in his 1963 report to halt the covert dosage of unknown substances on unwitting American citizens, the agency's top officers opposed such restrictions.`,
                `After the 1973 orders to destroy any MKUltra-related documents were issued, journalist Seymour Hersh published a seemingly 'unrelated' exposé on the CIA's unlawful intelligence operations, triggering widespread public outrage and congressional scrutiny. This eventually prompted the establishment of the Church Committee and introduced federal oversight into an agency long guarded by its confidentiality.`,
                `The committee now finds itself in the midst of a deepening crisis shortly after the release of the Rockefeller Commission's report. And yet, even as the truth nears the surface, the true extent of the CIA's atrocities still remains unknown. The responsibility now lies in your hands, harbingers of truth, and there is no margin for error.`,
                `Functioning of the Committee: The committee session for UNCA-Cartoonists is divided into crisis sessions and cartooning sessions. During the cartooning sessions, delegates will work on their assigned task. The delegates will perform such tasks according to their assigned sub-committee's agenda while also strictly adhering to their assigned news agency's political bias. During the crisis sessions, delegates will deliberate upon and debate the crisis at hand, providing suitable paperwork while also following their news agencies' biases.`
            ]
        }
    };

    const committee = committees[committeeId];

    return (
        <div ref={rootRef} className={`committee-detail${isIndia ? ' committee-detail--india' : ''}${isIndia && flickerOn ? ' is-flicker' : ''}${isJustice ? ' committee-detail--justice' : ''}${justiceCrashed ? ' is-crashed' : ''}${isJustice && justicePhase === 'impact' ? ' is-impact' : ''}`} style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
            {isJustice && (
                <div className="justice-atmo" aria-hidden="true">
                    {JUSTICE_PARTICLES.map((particle, index) => (
                        <span
                            key={`particle-${index}`}
                            className="justice-particle"
                            style={{
                                left: `${particle.left}%`,
                                top: `${particle.top}%`,
                                '--drift': `${particle.drift}px`,
                                '--p-scale': particle.scale,
                                animationDuration: `${particle.duration}s`,
                                animationDelay: `${particle.delay}s`
                            }}
                        />
                    ))}
                </div>
            )}
            {isJustice && (
                <div className={`justice-fx justice-fx--${justicePhase}`} aria-hidden="true">
                    <div className="justice-fx__wipe" />
                    <div className="justice-fx__impact">
                        <span className="justice-fx__impact-glow" />
                        <span className="justice-fx__impact-ring" />
                        <span className="justice-fx__impact-core" />
                        {JUSTICE_IMPACT_SMOKE.map((puff, index) => (
                            <span key={`smoke-${index}`} className="justice-fx__impact-smoke" style={{ '--a': puff.a, '--d': puff.d, animationDelay: puff.dl }} />
                        ))}
                        {JUSTICE_IMPACT_SPARKS.map((spark, index) => (
                            <span key={`spark-${index}`} className="justice-fx__spark" style={{ '--a': spark.a, '--d': spark.d, animationDelay: spark.dl }} />
                        ))}
                    </div>
                </div>
            )}
            {isJustice && (
                <Suspense fallback={null}>
                    <JusticeJet phase={justicePhase} />
                </Suspense>
            )}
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
                        padding: '100px 0'
                    }}>
                        {committee.hiddenAscii}
                    </pre>
                </div>
            )}
            {isIndia && (
                <div className="lok-cracks" aria-hidden="true">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                        <defs>
                            <g id="lok-crack-paths" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                <path vectorEffect="non-scaling-stroke" d="M0 0 L2.6 1.2 L3.6 3.4 L6.2 4.2 L7 6.6 L9.4 7.4" />
                                <path vectorEffect="non-scaling-stroke" d="M2.6 1.2 L2 3 L0.5 3.8" />
                                <path vectorEffect="non-scaling-stroke" d="M3.6 3.4 L4 5.4 L2.8 6.6" />
                                <path vectorEffect="non-scaling-stroke" d="M7 6.6 L7.6 8.4" />
                                <path vectorEffect="non-scaling-stroke" d="M100 0 L97.4 1.2 L96.4 3.4 L93.8 4.2 L93 6.6 L90.6 7.4" />
                                <path vectorEffect="non-scaling-stroke" d="M97.4 1.2 L98 3 L99.5 3.8" />
                                <path vectorEffect="non-scaling-stroke" d="M96.4 3.4 L96 5.4 L97.2 6.6" />
                                <path vectorEffect="non-scaling-stroke" d="M93 6.6 L92.4 8.4" />
                                <path vectorEffect="non-scaling-stroke" d="M0 100 L2.6 98.8 L3.6 96.6 L6.2 95.8 L7 93.4 L9.4 92.6" />
                                <path vectorEffect="non-scaling-stroke" d="M2.6 98.8 L2 97 L0.5 96.2" />
                                <path vectorEffect="non-scaling-stroke" d="M3.6 96.6 L4 94.6 L2.8 93.4" />
                                <path vectorEffect="non-scaling-stroke" d="M7 93.4 L7.6 91.6" />
                                <path vectorEffect="non-scaling-stroke" d="M100 100 L97.4 98.8 L96.4 96.6 L93.8 95.8 L93 93.4 L90.6 92.6" />
                                <path vectorEffect="non-scaling-stroke" d="M97.4 98.8 L98 97 L99.5 96.2" />
                                <path vectorEffect="non-scaling-stroke" d="M96.4 96.6 L96 94.6 L97.2 93.4" />
                                <path vectorEffect="non-scaling-stroke" d="M93 93.4 L92.4 91.6" />
                                <path vectorEffect="non-scaling-stroke" d="M47 0 L47.6 1.3 L46.7 2.6 L47.5 4" />
                                <path vectorEffect="non-scaling-stroke" d="M53 100 L52.4 98.7 L53.3 97.4 L52.5 96" />
                                <path vectorEffect="non-scaling-stroke" d="M0 48 L1.3 48.6 L2.6 47.7 L4 48.5" />
                                <path vectorEffect="non-scaling-stroke" d="M100 52 L98.7 51.4 L97.4 52.3 L96 51.5" />
                                <path vectorEffect="non-scaling-stroke" d="M12 0 L11.5 1.3 L12.3 2.5 L11.6 3.6" />
                                <path vectorEffect="non-scaling-stroke" d="M25 0 L25.5 1.2 L24.6 2.4 L25.4 3.6" />
                                <path vectorEffect="non-scaling-stroke" d="M63 0 L62.5 1.4 L63.4 2.6 L62.7 3.8" />
                                <path vectorEffect="non-scaling-stroke" d="M78 0 L78.6 1.1 L77.8 2.3 L78.5 3.4" />
                                <path vectorEffect="non-scaling-stroke" d="M36 100 L36.5 98.8 L35.7 97.6 L36.4 96.4" />
                                <path vectorEffect="non-scaling-stroke" d="M22 100 L21.5 98.8 L22.4 97.6 L21.7 96.4" />
                                <path vectorEffect="non-scaling-stroke" d="M60 100 L60.5 98.7 L59.6 97.5 L60.3 96.3" />
                                <path vectorEffect="non-scaling-stroke" d="M80 100 L79.5 98.9 L80.4 97.8 L79.7 96.5" />
                                <path vectorEffect="non-scaling-stroke" d="M0 35 L1.2 34.5 L2.4 35.3 L3.5 34.6" />
                                <path vectorEffect="non-scaling-stroke" d="M0 22 L1.2 22.6 L2.4 21.7 L3.6 22.5" />
                                <path vectorEffect="non-scaling-stroke" d="M0 63 L1.3 62.5 L2.5 63.3 L3.7 62.6" />
                                <path vectorEffect="non-scaling-stroke" d="M0 78 L1.1 78.6 L2.3 77.8 L3.4 78.5" />
                                <path vectorEffect="non-scaling-stroke" d="M100 38 L98.8 38.6 L97.6 37.7 L96.4 38.5" />
                                <path vectorEffect="non-scaling-stroke" d="M100 25 L98.8 25.5 L97.6 24.6 L96.4 25.4" />
                                <path vectorEffect="non-scaling-stroke" d="M100 62 L98.7 62.6 L97.5 61.7 L96.3 62.4" />
                                <path vectorEffect="non-scaling-stroke" d="M100 80 L98.9 80.5 L97.8 79.6 L96.5 80.3" />
                            </g>
                        </defs>
                        <use href="#lok-crack-paths" className="lok-cracks__shadow" />
                        <use href="#lok-crack-paths" className="lok-cracks__core" />
                    </svg>
                </div>
            )}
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
                            {committee.logoFlicker && (
                                <img
                                    src={committee.logoFlicker}
                                    alt=""
                                    aria-hidden="true"
                                    className="committee-detail-hero__logo-img committee-detail-hero__logo-img--flicker"
                                />
                            )}
                        </div>
                    )}
                    {isJustice ? (
                        <JusticeReveal
                            as="h1"
                            className="committee-detail-hero__title"
                            text={committee.name}
                            mode="char"
                            armed={justiceArmed}
                            glow
                        />
                    ) : (
                        <h1 className="committee-detail-hero__title">{committee.name}</h1>
                    )}
                    <p className="committee-detail-hero__subtitle">SMUN 2027</p>
                    {committee.doubleDelegate && (
                        <p className="committee-detail-hero__double-delegate">DOUBLE DELEGATE</p>
                    )}
                </div>
            </section>

            <section className="committee-directors" style={{ position: 'relative', zIndex: 1 }}>
                <div className="container">
                    {isJustice ? (
                        <JusticeReveal
                            as="h2"
                            className="section-title"
                            text={committee.directors.length === 1 ? 'Committee Director' : 'Committee Directors'}
                            mode="char"
                            armed={justiceArmed}
                            glow
                        />
                    ) : (
                        <h2 className="section-title">
                            {committee.directors.length === 1 ? 'Committee Director' : 'Committee Directors'}
                        </h2>
                    )}
                    <div className="directors-row">
                        {committee.directors.map((director, index) => (
                            <div key={index} className="director-card">
                                <div className="director-card__photo">
                                    {getSecretariatPhotoPath(director.name) ? (
                                        <img src={getSecretariatPhotoPath(director.name)} alt={director.name} />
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

            <section className="committee-writeup" style={{ position: 'relative', zIndex: 1 }}>
                <div className="container">

                    {committee.agenda && (
                        <div className="committee-agenda">
                            {isJustice ? (
                                <JusticeReveal
                                    as="h2"
                                    className="committee-agenda__title"
                                    text="Agenda"
                                    mode="char"
                                    armed={justiceArmed}
                                    glow
                                />
                            ) : (
                                <h2 className="committee-agenda__title">Agenda</h2>
                            )}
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
                                <p className={committee.freezeDate === 'Classified' ? 'is-classified' : undefined}>{committee.freezeDate}</p>
                            </div>
                        )}
                        {committee.email && (
                            <div className="committee-meta__item">
                                <h3>Email</h3>
                                <p><a href={`mailto:${committee.email}`}>{committee.email}</a></p>
                            </div>
                        )}
                    </div>

                    <div className="committee-resources-links" style={{ marginBottom: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <span className="resource-btn resource-btn--disabled" style={{ width: 'auto', minWidth: '280px', padding: '1rem 2rem' }} aria-disabled="true">
                            Background Guide: Coming Soon
                        </span>
                        <span className="resource-btn resource-btn--disabled" style={{ width: 'auto', minWidth: '280px', padding: '1rem 2rem' }} aria-disabled="true">
                            Paperwork & Procedure Guide: Coming Soon
                        </span>
                    </div>

                    {isJustice ? (
                        <JusticeReveal
                            as="h2"
                            className="section-title"
                            text="About the Committee"
                            mode="char"
                            armed={justiceArmed}
                            glow
                        />
                    ) : (
                        <h2 className="section-title">About the Committee</h2>
                    )}
                    <div className="writeup-placeholder">
                        {committee.writeup.map((paragraph, index) => {
                            if (isJustice && index === 0) {
                                return (
                                    <JusticeReveal
                                        key={index}
                                        as="blockquote"
                                        className="justice-quote"
                                        text={paragraph}
                                        mode="char"
                                        armed={justiceArmed}
                                        glow
                                        drip
                                        bright={['JUSTICE', 'AWAKENS', 'SLEEPS']}
                                    />
                                );
                            }
                            if (isJustice) {
                                return (
                                    <JusticeReveal
                                        key={index}
                                        as="p"
                                        className="justice-para"
                                        text={paragraph}
                                        mode="word"
                                        armed={justiceArmed}
                                    />
                                );
                            }
                            return <p key={index}>{paragraph}</p>;
                        })}
                    </div>

                </div>
            </section>
        </div>
    );
};

export default CommitteeDetail;
