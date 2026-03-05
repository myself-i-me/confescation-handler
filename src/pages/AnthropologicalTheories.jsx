import { useState, useEffect, useRef } from "react";

const THEORIES = [
  {
    id: "classical-evolution",
    name: "Classical Evolutionism",
    period: "1860s–1900s",
    color: "#D4A574",
    accent: "#8B5E3C",
    emoji: "🪜",
    coreIdea:
      "All societies evolve in a unilinear direction — from 'savagery' to 'civilization' — passing through fixed, universal stages. Western society is the most 'evolved'.",
    keyTerms: ["Unilinear evolution", "Survivals", "Comparative method", "Armchair anthropology"],
    methodology: "Comparative method — compared cultures across the world to arrange them on an evolutionary ladder. Armchair anthropology (no fieldwork).",
    criticism: [
      "Ethnocentric — placed Western civilization at the apex",
      "Unilinear assumption was flawed — cultures don't all follow the same path",
      "Armchair methodology — most never did fieldwork",
      "Ignored diffusion — cultures can borrow rather than independently evolving",
      "Value-laden categories — 'savage' and 'primitive' carry moral judgments",
    ],
    thinkers: [
      {
        name: "E.B. Tylor",
        years: "1832–1917",
        title: "Father of Cultural Anthropology",
        keyWork: "Primitive Culture (1871)",
        ideas: [
          "Gave the first anthropological definition of culture — 'that complex whole which includes knowledge, belief, art, morals, law, custom...'",
          "Concept of 'Survivals' — traces of earlier stages persisting in advanced societies (e.g., superstitions)",
          "Evolution of Religion: Animism → Polytheism → Monotheism",
        ],
        memoryTrick: "Tylor = Tailor of culture definition. He 'tailored' the first definition of culture.",
      },
      {
        name: "L.H. Morgan",
        years: "1818–1881",
        title: "Pioneer of Kinship Studies",
        keyWork: "Ancient Society (1877)",
        ideas: [
          "Three stages: Savagery → Barbarism → Civilization (each subdivided into Lower, Middle, Upper)",
          "Each stage defined by technological markers (fire, pottery, iron, alphabet)",
          "Classified kinship into Classificatory and Descriptive systems",
          "Influenced Marx & Engels — Engels' Origin of the Family was based on Morgan",
        ],
        memoryTrick: "Morgan = More-stages. He gave the most detailed stage-wise breakdown (Savagery → Barbarism → Civilization).",
      },
      {
        name: "J.G. Frazer",
        years: "1854–1941",
        title: "Scholar of Magic & Religion",
        keyWork: "The Golden Bough (1890)",
        ideas: [
          "Evolution of human thought: Magic → Religion → Science",
          "Magic = humans try to directly control nature (pseudo-science)",
          "Religion = when magic fails, humans appeal to supernatural beings",
          "Science = rational understanding replaces both",
        ],
        memoryTrick: "Frazer = FRazer → FRom magic. He traced FROM magic to religion to science.",
      },
    ],
    pyqs: [
      "Critically examine the contribution of Tylor and Morgan to the understanding of evolution of culture and society.",
      "Discuss the comparative method of Classical Evolutionists. What are its limitations?",
      "Comment on the stages of evolution of religion as proposed by Frazer.",
    ],
  },
  {
    id: "diffusionism",
    name: "Diffusionism",
    period: "1900s–1930s",
    color: "#7EB5A6",
    accent: "#3D7A6A",
    emoji: "🌊",
    coreIdea:
      "Cultural similarities across societies are not due to independent invention (as Evolutionists argued), but due to diffusion — the spread of cultural traits from one society to another through migration, trade, or contact.",
    keyTerms: ["Diffusion", "Culture circles (Kulturkreise)", "Heliocentric theory", "Culture traits", "Culture areas"],
    methodology: "Traced the geographic spread of cultural traits, artifacts, and ideas. Mapped 'culture circles' or areas of origin.",
    criticism: [
      "Over-emphasized borrowing, ignored independent invention entirely",
      "Heliocentric (Egypt-centric) theory of British school was extreme and unsupported",
      "Lacked systematic fieldwork in many cases",
      "German school's 'culture circles' were too rigid and speculative",
    ],
    thinkers: [
      {
        name: "British School (G.E. Smith & W.J. Perry)",
        years: "Early 1900s",
        title: "Heliocentric Diffusionism",
        keyWork: "The Ancient Egyptians (Smith), The Children of the Sun (Perry)",
        ideas: [
          "Extreme position: ALL major cultural innovations originated in Egypt",
          "Called 'Heliocentric' diffusionism — Egypt as the 'sun' from which culture radiated",
          "Other societies merely received and degraded these innovations",
        ],
        memoryTrick: "British = Egypt-obsessed. Smith & Perry thought the Sun (of culture) rose from Egypt alone.",
      },
      {
        name: "German-Austrian School (Graebner & Schmidt)",
        years: "Early 1900s",
        title: "Kulturkreise (Culture Circles)",
        keyWork: "Graebner's Methode der Ethnologie",
        ideas: [
          "Proposed 'Kulturkreise' (Culture Circles) — clusters of related traits that spread together",
          "More moderate than British school — accepted multiple centres of origin",
          "Fr. Wilhelm Schmidt added a religious dimension — belief in one supreme God (Urmonotheismus) as the original form",
        ],
        memoryTrick: "German = Kreise (circles). Think of culture spreading in circles/waves from multiple centres.",
      },
      {
        name: "American School (Clark Wissler & A.L. Kroeber)",
        years: "Early 1900s",
        title: "Culture Area Approach",
        keyWork: "Wissler's The American Indian",
        ideas: [
          "Most moderate and empirical of the three",
          "Developed 'Culture Area' concept — geographic regions sharing similar cultural traits",
          "Wissler's 'Age-Area Hypothesis' — traits found in widest area are the oldest",
          "Kroeber refined culture area mapping of Native American groups",
        ],
        memoryTrick: "American = Area. They mapped culture AREAS rather than making grand claims about one origin.",
      },
    ],
    pyqs: [
      "Compare and contrast the British, German and American schools of Diffusionism.",
      "Critically examine the concept of Kulturkreise.",
      "Discuss the contribution of Diffusionists to anthropological thought.",
    ],
  },
  {
    id: "historical-particularism",
    name: "Historical Particularism",
    period: "1900s–1940s",
    color: "#A0B8D8",
    accent: "#4A6FA5",
    emoji: "🔍",
    coreIdea:
      "Each culture is unique and must be understood on its own terms, through its own particular history. Rejected grand evolutionary schemes and sweeping generalizations. Emphasis on intensive fieldwork and empirical data.",
    keyTerms: ["Cultural relativism", "Fieldwork", "Inductive method", "Particular histories", "Anti-racism"],
    methodology: "Intensive fieldwork, participant observation, collecting data before theorizing. Inductive approach — build theory from facts, not the other way round.",
    criticism: [
      "Too particularistic — by rejecting all generalizations, it made cross-cultural comparison difficult",
      "Anti-theoretical — focused so much on data collection that it avoided building broader theory",
      "Called 'historical' but rarely used actual historical documents",
    ],
    thinkers: [
      {
        name: "Franz Boas",
        years: "1858–1942",
        title: "Father of American Anthropology",
        keyWork: "The Mind of Primitive Man (1911)",
        ideas: [
          "Rejected unilinear evolution — argued each culture has its own unique history",
          "Championed Cultural Relativism — no culture is superior or inferior, each must be understood in its own context",
          "Insisted on rigorous fieldwork and learning local languages",
          "Fought scientific racism — showed race, language, and culture are independent",
          "Trained a generation of influential students: Benedict, Mead, Kroeber, Sapir",
          "Concept of 'Cultural Glasses' — we all see the world through our own cultural lens",
        ],
        memoryTrick: "Boas = Boss of fieldwork. He BOSSed everyone into doing proper fieldwork instead of sitting in armchairs.",
      },
    ],
    pyqs: [
      "Critically examine the contribution of Franz Boas to anthropological theory.",
      "Discuss Historical Particularism as a critique of Classical Evolutionism.",
      "What is Cultural Relativism? Discuss its significance in anthropological studies.",
    ],
  },
  {
    id: "functionalism",
    name: "Functionalism",
    period: "1920s–1950s",
    color: "#E8A87C",
    accent: "#C5652A",
    emoji: "⚙️",
    coreIdea:
      "Every cultural practice, institution, or belief exists because it serves a function — it fulfills some biological or psychological need of individuals. Culture is like a toolkit for satisfying human needs.",
    keyTerms: ["Function", "Needs", "Participant observation", "Ethnography", "Biological needs"],
    methodology: "Intensive long-term fieldwork, participant observation. Study a culture as a living whole, not through historical reconstruction.",
    criticism: [
      "If everything has a function, how do you explain cultural change?",
      "Tautological — 'it exists because it functions, it functions because it exists'",
      "Ignored history entirely — treated societies as if they had no past",
      "Conservative bias — justified status quo by saying everything serves a purpose",
    ],
    thinkers: [
      {
        name: "B. Malinowski",
        years: "1884–1942",
        title: "Father of Fieldwork / Ethnography",
        keyWork: "Argonauts of the Western Pacific (1922)",
        ideas: [
          "Culture exists to satisfy 7 basic biological needs (nutrition, reproduction, safety, etc.)",
          "Each need has a cultural response — institutions arise to fulfill needs",
          "Hierarchy: Biological needs → Instrumental needs → Integrative needs",
          "Pioneered modern fieldwork method — lived in Trobriand Islands for years",
          "Studied the Kula Ring — ceremonial exchange system showing economics is embedded in social relations",
        ],
        memoryTrick: "Malinowski = MALI-NEEDS-ki. He connected everything to biological NEEDS.",
      },
    ],
    pyqs: [
      "Discuss Malinowski's theory of Functionalism with suitable examples.",
      "How did Malinowski transform anthropological fieldwork methodology?",
      "Critically evaluate the functional approach in social anthropology.",
    ],
  },
  {
    id: "structural-functionalism",
    name: "Structural-Functionalism",
    period: "1930s–1960s",
    color: "#C8A2C8",
    accent: "#8B5C8B",
    emoji: "🏗️",
    coreIdea:
      "Society is like a living organism — each part (institution) contributes to the maintenance of the whole social structure. Focus is not on individual needs (like Malinowski) but on how institutions maintain social order and solidarity.",
    keyTerms: ["Social structure", "Social function", "Organic analogy", "Social solidarity", "Synchronic analysis"],
    methodology: "Comparative method across societies, synchronic (snapshot) analysis rather than historical. Influenced by Durkheim's sociology.",
    criticism: [
      "Too static — couldn't explain social change or conflict",
      "Organic analogy is limited — societies aren't really like biological organisms",
      "Ignored individual agency — people reduced to roles within structure",
      "Conservative — assumed social order and harmony as the norm",
    ],
    thinkers: [
      {
        name: "A.R. Radcliffe-Brown",
        years: "1881–1955",
        title: "Father of Structural-Functionalism",
        keyWork: "Structure and Function in Primitive Society (1952)",
        ideas: [
          "Society is like an organism — each institution is an organ serving the whole",
          "Focused on 'social structure' — the network of social relations",
          "Function = contribution of an institution to maintaining social structure (not individual needs)",
          "Influenced by Durkheim — emphasis on social solidarity",
          "Studied joking and avoidance relationships among kin",
        ],
        memoryTrick: "Radcliffe-Brown = Structure-BROWN. He built the STRUCTURE of society like a building (brown bricks).",
      },
    ],
    pyqs: [
      "Compare and contrast the theoretical positions of Malinowski and Radcliffe-Brown.",
      "Discuss the concept of social structure as propounded by Radcliffe-Brown.",
      "Critically examine Structural-Functionalism and its limitations.",
    ],
  },
  {
    id: "culture-personality",
    name: "Culture and Personality",
    period: "1930s–1950s",
    color: "#F2B5D4",
    accent: "#C4537A",
    emoji: "🧠",
    coreIdea:
      "Culture shapes personality, and personality in turn sustains culture. Each culture produces a distinct 'personality type' among its members. Bridge between anthropology and psychology.",
    keyTerms: ["Basic personality", "Modal personality", "National character", "Configuration", "Enculturation"],
    methodology: "Combined anthropological fieldwork with psychological methods — life histories, projective tests (Rorschach, TAT), child-rearing studies.",
    criticism: [
      "Over-generalized — reduced entire cultures to single personality types",
      "Ignored individual variation within cultures",
      "Psychological tests (Rorschach etc.) had Western cultural bias",
      "Concept of 'national character' was too simplistic",
    ],
    thinkers: [
      {
        name: "Ruth Benedict",
        years: "1887–1948",
        title: "Configurations of Culture",
        keyWork: "Patterns of Culture (1934)",
        ideas: [
          "Each culture has a dominant 'configuration' or pattern — like a personality",
          "Apollonian cultures (Pueblo/Zuni) — value restraint, moderation, harmony",
          "Dionysian cultures (Plains Indians) — value excess, ecstasy, individualism",
          "The Chrysanthemum and the Sword (1946) — study of Japanese national character",
        ],
        memoryTrick: "Benedict = BEND-a-dict. She 'bent' psychology into anthropology. Apollo vs Dionysus — calm vs wild.",
      },
      {
        name: "Margaret Mead",
        years: "1901–1978",
        title: "Pioneer of Gender & Adolescence Studies",
        keyWork: "Coming of Age in Samoa (1928)",
        ideas: [
          "Adolescent stress is culturally determined, not biologically universal",
          "Sex and Temperament (1935) — gender roles vary across cultures, not fixed by biology",
          "Studied three New Guinea tribes: Arapesh (both gentle), Mundugumor (both aggressive), Tchambuli (reversed gender roles)",
        ],
        memoryTrick: "Mead = MEAD-ia sensation. Her work on gender was revolutionary and made headlines like media sensations.",
      },
      {
        name: "Ralph Linton",
        years: "1893–1953",
        title: "Status-Role & Basic Personality",
        keyWork: "The Cultural Background of Personality (1945)",
        ideas: [
          "Concepts of Status (position) and Role (behavior expected of that position)",
          "Collaborated with Kardiner on 'Basic Personality Structure'",
          "Distinguished Ascribed status (given at birth) vs Achieved status (earned)",
        ],
        memoryTrick: "Linton = LINE-ton. People stand in LINE based on their STATUS and ROLE in society.",
      },
      {
        name: "Abram Kardiner",
        years: "1891–1981",
        title: "Psychoanalytic Anthropology",
        keyWork: "The Individual and His Society (1939)",
        ideas: [
          "Primary Institutions (family, child-rearing) shape Basic Personality Structure",
          "Basic Personality then creates Secondary Institutions (religion, myths, art)",
          "Used Freudian psychoanalysis in anthropological context",
        ],
        memoryTrick: "Kardiner = CARD-inner. Primary institutions are the CARDS dealt to you → they shape your INNER personality.",
      },
      {
        name: "Cora Du Bois",
        years: "1903–1991",
        title: "Modal Personality",
        keyWork: "The People of Alor (1944)",
        ideas: [
          "Critiqued 'Basic Personality' as too uniform — proposed 'Modal Personality' instead",
          "Modal Personality = the most frequently occurring personality type in a culture (statistical mode)",
          "Acknowledged that individuals within a culture vary",
        ],
        memoryTrick: "Du Bois = MODE. She introduced MODAL personality — the MODE (most common type).",
      },
    ],
    pyqs: [
      "Discuss the contributions of Ruth Benedict and Margaret Mead to the Culture and Personality school.",
      "Critically examine the concept of 'Basic Personality Structure' as propounded by Kardiner.",
      "Evaluate the Culture and Personality school and its relevance today.",
    ],
  },
  {
    id: "neo-evolutionism",
    name: "Neo-Evolutionism",
    period: "1940s–1970s",
    color: "#B5D99C",
    accent: "#5A8A3C",
    emoji: "🔄",
    coreIdea:
      "Revived the idea of cultural evolution BUT rejected unilinear model. Accepted multiple paths (multilinear) and focused on technology, energy, and ecology as drivers of evolution rather than race or inherent superiority.",
    keyTerms: ["Multilinear evolution", "Energy", "Cultural ecology", "Urban revolution", "Levels of integration"],
    methodology: "Comparative and cross-cultural analysis, archaeological evidence, ecological analysis. More scientific and less ethnocentric than Classical Evolutionism.",
    criticism: [
      "Still somewhat deterministic — technology/energy as primary drivers may be too reductive",
      "Steward's cultural ecology underplayed the role of ideology and belief systems",
      "Sahlins & Service's classification of societies was still somewhat linear (band→tribe→chiefdom→state)",
    ],
    thinkers: [
      {
        name: "V. Gordon Childe",
        years: "1892–1957",
        title: "Archaeological Evolutionism",
        keyWork: "Man Makes Himself (1936)",
        ideas: [
          "Identified two great revolutions: Neolithic Revolution (food production) and Urban Revolution (cities & civilization)",
          "Focused on technology and economy as drivers of social change",
          "Used archaeological evidence, not speculation",
        ],
        memoryTrick: "Childe = CHILD grows up. Like a child, humanity 'grew up' through Neolithic & Urban Revolutions.",
      },
      {
        name: "Leslie White",
        years: "1900–1975",
        title: "Energy & Evolution",
        keyWork: "The Science of Culture (1949)",
        ideas: [
          "Culture evolves as the amount of ENERGY harnessed per capita per year increases",
          "White's Law: C = E × T (Culture = Energy × Technology)",
          "Defined three components of culture: Technological, Sociological, Ideological — technology is primary",
        ],
        memoryTrick: "White = WATT (energy unit). Leslie WHITE is all about ENERGY — more watts = more evolution.",
      },
      {
        name: "Julian Steward",
        years: "1902–1972",
        title: "Father of Cultural Ecology",
        keyWork: "Theory of Culture Change (1955)",
        ideas: [
          "Proposed MULTILINEAR evolution — cultures evolve along multiple paths depending on environment",
          "Founded Cultural Ecology — relationship between culture and environment",
          "Concept of 'Culture Core' — features most directly related to subsistence and economic activities",
          "Studied how similar environments produce similar cultural adaptations independently",
        ],
        memoryTrick: "Steward = STEW-of-environment. Culture is a STEW made from environmental ingredients. Multiple recipes (multilinear).",
      },
      {
        name: "Sahlins & Service",
        years: "1930s–2000s",
        title: "General & Specific Evolution",
        keyWork: "Evolution and Culture (1960)",
        ideas: [
          "Distinguished General Evolution (overall progress of culture) from Specific Evolution (adaptation of particular cultures)",
          "Service's classification: Band → Tribe → Chiefdom → State",
          "Sahlins also wrote 'Stone Age Economics' — argued hunter-gatherers were the 'original affluent society'",
        ],
        memoryTrick: "Sahlins & Service = S&S like a STORE. General store (general evolution) vs Specific boutique (specific evolution).",
      },
    ],
    pyqs: [
      "Compare and contrast Classical Evolutionism with Neo-Evolutionism.",
      "Discuss Leslie White's concept of energy and cultural evolution.",
      "Critically examine Julian Steward's concept of Cultural Ecology and Multilinear Evolution.",
      "Write a note on Sahlins and Service's contribution to Neo-Evolutionism.",
    ],
  },
  {
    id: "structuralism",
    name: "Structuralism",
    period: "1950s–1970s",
    color: "#A8D8EA",
    accent: "#3A7CA5",
    emoji: "🧩",
    coreIdea:
      "Beneath the surface diversity of cultures lie universal structures of the human mind. All cultures organize knowledge through binary oppositions (nature/culture, raw/cooked, male/female). Focus on deep structures, not surface content.",
    keyTerms: ["Binary opposition", "Deep structure", "Bricolage", "Mythemes", "Structural analysis"],
    methodology: "Analysis of myths, kinship, and classification systems to uncover hidden binary structures. Borrowed from structural linguistics (Saussure).",
    criticism: [
      "Too abstract and difficult to verify empirically",
      "Ignored individual agency and historical change",
      "Binary oppositions don't capture the complexity of all cultural phenomena",
      "Accused of intellectualism — reduced rich cultural life to logical structures",
    ],
    thinkers: [
      {
        name: "Claude Lévi-Strauss",
        years: "1908–2009",
        title: "Father of Structural Anthropology",
        keyWork: "Structural Anthropology (1958), The Raw and the Cooked (1964)",
        ideas: [
          "Human mind works through BINARY OPPOSITIONS — nature/culture, raw/cooked, life/death",
          "Myths across cultures share the same deep structure (mythemes) despite different surface content",
          "Kinship is a system of communication — exchange of women between groups (alliance theory)",
          "Concept of Bricolage — 'primitive' thought uses available materials creatively, like a handyman",
          "Influenced by Saussure's linguistics — meaning comes from relationships, not things in isolation",
        ],
        memoryTrick: "Lévi-Strauss = LEVI'S JEANS. Jeans have TWO legs — everything is BINARY (two opposites).",
      },
      {
        name: "Edmund Leach",
        years: "1910–1989",
        title: "Modified Structuralist",
        keyWork: "Political Systems of Highland Burma (1954)",
        ideas: [
          "Applied structuralism but was more flexible — accepted that structures change over time",
          "Studied the Kachin of Burma — showed societies oscillate between two models (gumsa and gumlao)",
          "Criticized Radcliffe-Brown's static view — societies are in dynamic equilibrium, not fixed",
          "Bridged Structuralism and Functionalism",
        ],
        memoryTrick: "Leach = LEACH like water. Structures LEAK and CHANGE over time — not fixed like Lévi-Strauss thought.",
      },
    ],
    pyqs: [
      "Discuss the structuralist approach of Lévi-Strauss with special reference to his analysis of myths.",
      "Compare the theoretical contributions of Lévi-Strauss and Radcliffe-Brown.",
      "Critically examine the concept of binary opposition in Structuralism.",
    ],
  },
  {
    id: "cultural-materialism",
    name: "Cultural Materialism",
    period: "1960s–1990s",
    color: "#FFD97D",
    accent: "#C49B1A",
    emoji: "🏭",
    coreIdea:
      "Material conditions (technology, economy, environment, population) determine culture. Infrastructure (mode of production & reproduction) shapes Structure (social organization), which shapes Superstructure (ideology, religion, values).",
    keyTerms: ["Infrastructure", "Structure", "Superstructure", "Techno-environmental determinism", "Etic approach"],
    methodology: "Etic (outsider/observer) perspective. Scientific, materialist analysis. Look at what people DO, not what they SAY they do.",
    criticism: [
      "Reductive — reduces all cultural phenomena to material causes",
      "Ignores the role of ideas, beliefs, and agency in shaping society",
      "Etic-only approach ignores insider (emic) perspectives",
      "Some explanations feel forced — e.g., Harris's explanation of the Hindu sacred cow",
    ],
    thinkers: [
      {
        name: "Marvin Harris",
        years: "1927–2001",
        title: "Founder of Cultural Materialism",
        keyWork: "Cultural Materialism (1979), Cows, Pigs, Wars and Witches (1974)",
        ideas: [
          "Infrastructure → Structure → Superstructure (causal hierarchy)",
          "Infrastructure (technology, economy, environment) is the PRIMARY determinant",
          "Explained India's sacred cow as ecologically rational — cows provide more value alive (milk, dung, plowing) than dead",
          "Explained Aztec cannibalism as protein deficiency, not religion",
          "Distinguished Emic (insider view) vs Etic (outsider/scientific view) — prioritized Etic",
        ],
        memoryTrick: "Harris = HARD materialist. Everything is explained by HARD material conditions — economy, technology, environment.",
      },
    ],
    pyqs: [
      "Discuss Marvin Harris's theory of Cultural Materialism with suitable examples.",
      "Critically evaluate the concept of infrastructural determinism.",
      "Compare Cultural Materialism with Marxist approaches in anthropology.",
    ],
  },
  {
    id: "symbolic-interpretive",
    name: "Symbolic & Interpretive Theories",
    period: "1960s–1980s",
    color: "#E6C3E6",
    accent: "#9B4D9B",
    emoji: "🎭",
    coreIdea:
      "Culture is a system of shared symbols and meanings. The job of the anthropologist is not to explain culture causally, but to INTERPRET it — like reading a text. Focus on meaning, not material causes.",
    keyTerms: ["Symbols", "Thick description", "Interpretation", "Ritual process", "Liminality", "Dominant symbols"],
    methodology: "Interpretive, hermeneutic. 'Thick description' — detailed, context-rich interpretation of cultural events. Understanding from the inside.",
    criticism: [
      "Too subjective — interpretation varies from one anthropologist to another",
      "Difficult to verify or falsify — is it science or literature?",
      "Ignores material conditions, power relations, and political economy",
      "Accused of being elitist — anthropologist as the sole 'reader' of culture",
    ],
    thinkers: [
      {
        name: "Victor Turner",
        years: "1920–1983",
        title: "Symbolism in Rituals",
        keyWork: "The Forest of Symbols (1967), The Ritual Process (1969)",
        ideas: [
          "Studied RITUALS — especially rituals of transition (rites of passage)",
          "Concept of Liminality — the 'in-between' stage in rituals where normal social structure is suspended",
          "Communitas — the intense feeling of social equality and togetherness during liminal phase",
          "Dominant Symbols — symbols with multiple meanings that condense many ideas (e.g., Mudyi tree among Ndembu = breast milk, matriliny, unity)",
        ],
        memoryTrick: "Turner = TURN-er. He studied how people TURN from one social status to another through rituals.",
      },
      {
        name: "David Schneider",
        years: "1918–1995",
        title: "Symbolic Study of Kinship",
        keyWork: "American Kinship: A Cultural Account (1968)",
        ideas: [
          "Kinship is a system of SYMBOLS, not biology",
          "In American culture, kinship is organized around two symbols: 'blood' (nature) and 'law' (code of conduct)",
          "Challenged the assumption that kinship is universal and biologically based",
          "Argued anthropology had imposed Western kinship concepts on other cultures",
        ],
        memoryTrick: "Schneider = SNIP-der. He SNIPPED the biological cord from kinship — kinship is symbols, not blood.",
      },
      {
        name: "Clifford Geertz",
        years: "1926–2006",
        title: "Father of Interpretive Anthropology",
        keyWork: "The Interpretation of Cultures (1973)",
        ideas: [
          "Culture is a 'web of significance' that humans themselves spin",
          "Anthropology is not a science seeking laws, but an interpretive discipline seeking MEANING",
          "Coined 'Thick Description' — not just describing what happened, but layering in context, intention, and meaning",
          "Famous example: the difference between a wink and a twitch — same physical act, entirely different meaning",
          "Studied Balinese cockfight as a 'text' that reveals Balinese values about status, masculinity, and honor",
        ],
        memoryTrick: "Geertz = GAZE. He taught us to GAZE deeply at culture — not just look, but INTERPRET what you see.",
      },
    ],
    pyqs: [
      "Discuss Clifford Geertz's concept of 'Thick Description' and its significance.",
      "Critically examine Victor Turner's concepts of Liminality and Communitas.",
      "Evaluate the Symbolic and Interpretive approach in anthropology.",
    ],
  },
  {
    id: "cognitive",
    name: "Cognitive Theories",
    period: "1960s–1970s",
    color: "#B8D4E3",
    accent: "#4A7A9B",
    emoji: "💭",
    coreIdea:
      "Culture exists in the MIND — it is a system of knowledge, categories, and rules that people use to perceive and organize the world. The goal is to discover how people in a culture THINK and CLASSIFY their world.",
    keyTerms: ["Ethnoscience", "Folk taxonomy", "Componential analysis", "Cognitive maps", "Emic categories"],
    methodology: "Emic approach — discover the categories and classifications that people themselves use. Componential analysis, folk taxonomies, semantic domains.",
    criticism: [
      "Too narrow — focused only on classification and naming, ignored emotion, power, history",
      "Produced very detailed but limited studies — couldn't address big questions",
      "Assumed culture is primarily cognitive — ignored practice and behavior",
      "Extremely technical and difficult to apply broadly",
    ],
    thinkers: [
      {
        name: "Stephen Tyler",
        years: "1932–2020",
        title: "Ethnoscience / Cognitive Anthropology",
        keyWork: "Cognitive Anthropology (1969)",
        ideas: [
          "Culture = a set of mental rules and categories for perceiving and organizing experience",
          "Goal: discover the 'cognitive maps' people use to navigate their world",
          "Promoted 'ethnoscience' — discovering folk classifications in their own terms",
          "Later shifted to Post-modernism (edited 'Writing Culture')",
        ],
        memoryTrick: "Tyler = THINKER. Stephen TYLER focuses on how people THINK and categorize.",
      },
      {
        name: "Harold Conklin",
        years: "1926–2016",
        title: "Folk Classification Pioneer",
        keyWork: "Hanunóo Color Categories (1955)",
        ideas: [
          "Studied the Hanunóo people of Philippines — showed their color classification system was completely different from Western ones",
          "Hanunóo classify colors based on wetness/dryness and freshness/desiccation, not the spectrum",
          "Demonstrated that perception itself is culturally organized",
          "Pioneered 'ethno-botany' — studied how indigenous people classify plants",
        ],
        memoryTrick: "Conklin = CON-color. He showed that even COLORS are classified differently across cultures.",
      },
    ],
    pyqs: [
      "Discuss the main features of Cognitive Anthropology.",
      "Critically examine the contribution of ethnoscience to anthropological theory.",
      "How do cognitive anthropologists study culture? Illustrate with examples.",
    ],
  },
  {
    id: "postmodernism",
    name: "Post-Modernism in Anthropology",
    period: "1980s–present",
    color: "#F4A4A4",
    accent: "#C0392B",
    emoji: "🪞",
    coreIdea:
      "Questions the very possibility of objective knowledge about other cultures. Anthropological writing is not a mirror of reality but a CONSTRUCTION shaped by the author's power, position, and biases. Calls for reflexivity, multiple voices, and acknowledging power relations.",
    keyTerms: ["Reflexivity", "Representation crisis", "Polyvocality", "Writing Culture", "Power/knowledge", "Deconstruction"],
    methodology: "Experimental ethnography — dialogical, multi-voiced, reflexive writing. Question the author's authority. No single 'correct' account of a culture.",
    criticism: [
      "Extreme relativism — if no account is objective, is anthropology even possible?",
      "Navel-gazing — too focused on the anthropologist's own position, not on the people studied",
      "Politically paralysing — if we can't know 'truth', how do we advocate for marginalized peoples?",
      "More about critique than constructing alternative theories",
    ],
    thinkers: [
      {
        name: "Key figures",
        years: "1980s onwards",
        title: "The 'Writing Culture' moment",
        keyWork: "Writing Culture (Clifford & Marcus, 1986)",
        ideas: [
          "'Writing Culture' (1986) — landmark text that questioned how anthropologists represent other cultures",
          "Ethnographies are literary constructions, not objective mirrors of reality",
          "Called for 'polyvocality' — include the voices of the people being studied, not just the anthropologist's",
          "Reflexivity — the anthropologist must acknowledge their own biases, position, and power",
          "Influenced by Foucault (power/knowledge), Derrida (deconstruction), Said (Orientalism)",
          "Critiqued colonialism embedded in classical anthropological practice",
        ],
        memoryTrick: "Post-modernism = POST-mortem of anthropology. It did a POST-MORTEM — questioned whether traditional anthropology was 'dead' in its old form.",
      },
    ],
    pyqs: [
      "Discuss the Post-Modernist critique of ethnographic writing.",
      "What is reflexivity in anthropology? Discuss its significance.",
      "Critically examine the impact of Post-Modernism on anthropological theory and practice.",
    ],
  },
];

const COMPARE_DIMENSIONS = [
  { key: "period", label: "Time Period" },
  { key: "coreIdea", label: "Core Idea" },
  { key: "methodology", label: "Methodology" },
  { key: "keyTerms", label: "Key Terms" },
  { key: "criticism", label: "Criticisms" },
  { key: "thinkers", label: "Key Thinkers" },
];

function TheoryCard({ theory, isExpanded, onToggle, expandedSections, onToggleSection }) {
  const sections = [
    { key: "core", label: "Core Idea", icon: "💡" },
    { key: "thinkers", label: "Thinkers", icon: "👤" },
    { key: "terms", label: "Key Terms", icon: "📌" },
    { key: "method", label: "Methodology", icon: "🔬" },
    { key: "criticism", label: "Criticisms", icon: "⚠️" },
    { key: "pyqs", label: "Previous Year Questions", icon: "📝" },
  ];

  return (
    <div
      style={{
        background: "#1a1a2e",
        borderRadius: 16,
        border: `2px solid ${isExpanded ? theory.color : "#2a2a4a"}`,
        overflow: "hidden",
        transition: "all 0.3s ease",
        boxShadow: isExpanded ? `0 0 30px ${theory.color}22` : "none",
      }}
    >
      <div
        onClick={onToggle}
        style={{
          padding: "20px 24px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: isExpanded ? `${theory.color}15` : "transparent",
          transition: "background 0.3s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 28 }}>{theory.emoji}</span>
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 20,
                fontWeight: 700,
                color: theory.color,
                letterSpacing: "0.02em",
              }}
            >
              {theory.name}
            </div>
            <div style={{ fontSize: 13, color: "#8888aa", marginTop: 2, fontFamily: "'JetBrains Mono', monospace" }}>
              {theory.period}
            </div>
          </div>
        </div>
        <div
          style={{
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease",
            fontSize: 20,
            color: theory.color,
          }}
        >
          ▾
        </div>
      </div>

      {isExpanded && (
        <div style={{ padding: "0 24px 20px" }}>
          {sections.map((section) => {
            const sectionKey = `${theory.id}-${section.key}`;
            const isSectionOpen = expandedSections[sectionKey];

            return (
              <div key={section.key} style={{ marginTop: 8 }}>
                <div
                  onClick={() => onToggleSection(sectionKey)}
                  style={{
                    padding: "12px 16px",
                    background: isSectionOpen ? `${theory.color}12` : "#12122a",
                    borderRadius: 10,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    border: `1px solid ${isSectionOpen ? theory.color + "40" : "#2a2a4a"}`,
                    transition: "all 0.2s ease",
                  }}
                >
                  <span style={{ fontSize: 14, color: "#ddd", fontWeight: 600 }}>
                    {section.icon} {section.label}
                  </span>
                  <span
                    style={{
                      transform: isSectionOpen ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                      color: theory.color,
                      fontSize: 12,
                    }}
                  >
                    ▸
                  </span>
                </div>

                {isSectionOpen && (
                  <div
                    style={{
                      padding: "14px 16px",
                      background: "#0d0d20",
                      borderRadius: "0 0 10px 10px",
                      marginTop: -2,
                      border: `1px solid ${theory.color}20`,
                      borderTop: "none",
                    }}
                  >
                    {section.key === "core" && (
                      <p style={{ color: "#ccc", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{theory.coreIdea}</p>
                    )}

                    {section.key === "terms" && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {theory.keyTerms.map((term, i) => (
                          <span
                            key={i}
                            style={{
                              background: `${theory.color}20`,
                              color: theory.color,
                              padding: "5px 12px",
                              borderRadius: 20,
                              fontSize: 13,
                              fontWeight: 500,
                            }}
                          >
                            {term}
                          </span>
                        ))}
                      </div>
                    )}

                    {section.key === "method" && (
                      <p style={{ color: "#ccc", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{theory.methodology}</p>
                    )}

                    {section.key === "criticism" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {theory.criticism.map((c, i) => (
                          <div
                            key={i}
                            style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, color: "#ccc", lineHeight: 1.6 }}
                          >
                            <span style={{ color: "#ff6b6b", fontSize: 12, marginTop: 4, flexShrink: 0 }}>✗</span>
                            <span>{c}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.key === "thinkers" &&
                      theory.thinkers.map((t, i) => (
                        <ThinkerCard key={i} thinker={t} color={theory.color} isLast={i === theory.thinkers.length - 1} />
                      ))}

                    {section.key === "pyqs" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {theory.pyqs.map((q, i) => (
                          <div
                            key={i}
                            style={{
                              display: "flex",
                              gap: 10,
                              alignItems: "flex-start",
                              fontSize: 14,
                              color: "#ddd",
                              lineHeight: 1.6,
                            }}
                          >
                            <span
                              style={{
                                background: theory.color,
                                color: "#1a1a2e",
                                borderRadius: "50%",
                                width: 22,
                                height: 22,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 11,
                                fontWeight: 700,
                                flexShrink: 0,
                                marginTop: 2,
                              }}
                            >
                              Q
                            </span>
                            <span>{q}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ThinkerCard({ thinker, color, isLast }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        background: "#141430",
        borderRadius: 10,
        padding: "14px 16px",
        marginBottom: isLast ? 0 : 10,
        border: `1px solid ${color}25`,
      }}
    >
      <div
        onClick={() => setOpen(!open)}
        style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: color }}>{thinker.name}</div>
          <div style={{ fontSize: 12, color: "#8888aa", marginTop: 2 }}>
            {thinker.years} · {thinker.title}
          </div>
        </div>
        <span style={{ color: color, fontSize: 12, transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
          ▸
        </span>
      </div>

      {open && (
        <div style={{ marginTop: 12 }}>
          <div
            style={{
              fontSize: 12,
              color: "#aaa",
              marginBottom: 10,
              fontStyle: "italic",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            📖 {thinker.keyWork}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
            {thinker.ideas.map((idea, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>
                <span style={{ color: color, fontSize: 10, marginTop: 5, flexShrink: 0 }}>●</span>
                <span>{idea}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              background: `${color}15`,
              border: `1px dashed ${color}40`,
              borderRadius: 8,
              padding: "10px 14px",
              fontSize: 13,
              color: "#ddd",
              lineHeight: 1.6,
            }}
          >
            <span style={{ fontWeight: 700, color: color }}>🧠 Memory Trick: </span>
            {thinker.memoryTrick}
          </div>
        </div>
      )}
    </div>
  );
}

function CompareView({ selected }) {
  const theories = THEORIES.filter((t) => selected.includes(t.id));

  if (theories.length < 2) {
    return (
      <div style={{ textAlign: "center", padding: 60, color: "#6666aa" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
        <div style={{ fontSize: 16 }}>Select at least 2 theories above to compare</div>
      </div>
    );
  }

  const gridCols = `200px repeat(${theories.length}, 1fr)`;

  return (
    <div style={{ overflowX: "auto", paddingBottom: 16 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: gridCols,
          gap: 0,
          minWidth: theories.length * 280 + 200,
        }}
      >
        {/* Header */}
        <div style={{ padding: 16, background: "#12122a", borderRadius: "10px 0 0 0", fontWeight: 700, color: "#8888aa", fontSize: 13 }}>
          DIMENSION
        </div>
        {theories.map((t, i) => (
          <div
            key={t.id}
            style={{
              padding: 16,
              background: `${t.color}15`,
              borderRadius: i === theories.length - 1 ? "0 10px 0 0" : 0,
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: 24 }}>{t.emoji}</span>
            <div style={{ fontSize: 14, fontWeight: 700, color: t.color, marginTop: 4 }}>{t.name}</div>
            <div style={{ fontSize: 11, color: "#8888aa", fontFamily: "'JetBrains Mono', monospace" }}>{t.period}</div>
          </div>
        ))}

        {/* Rows */}
        {COMPARE_DIMENSIONS.map((dim, ri) => (
          <>
            <div
              key={`label-${dim.key}`}
              style={{
                padding: "14px 16px",
                background: ri % 2 === 0 ? "#0d0d20" : "#12122a",
                fontWeight: 600,
                color: "#aaa",
                fontSize: 13,
                display: "flex",
                alignItems: "flex-start",
              }}
            >
              {dim.label}
            </div>
            {theories.map((t) => (
              <div
                key={`${t.id}-${dim.key}`}
                style={{
                  padding: "14px 16px",
                  background: ri % 2 === 0 ? "#0d0d20" : "#12122a",
                  fontSize: 13,
                  color: "#ccc",
                  lineHeight: 1.65,
                  borderLeft: `1px solid #2a2a4a`,
                }}
              >
                {dim.key === "keyTerms" ? (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                    {t.keyTerms.map((term, i) => (
                      <span
                        key={i}
                        style={{
                          background: `${t.color}18`,
                          color: t.color,
                          padding: "3px 8px",
                          borderRadius: 12,
                          fontSize: 11,
                        }}
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                ) : dim.key === "criticism" ? (
                  t.criticism.map((c, i) => (
                    <div key={i} style={{ marginBottom: 4, display: "flex", gap: 6, alignItems: "flex-start" }}>
                      <span style={{ color: "#ff6b6b", fontSize: 10, marginTop: 4 }}>✗</span>
                      <span style={{ fontSize: 12 }}>{c}</span>
                    </div>
                  ))
                ) : dim.key === "thinkers" ? (
                  t.thinkers.map((th, i) => (
                    <div key={i} style={{ marginBottom: 6 }}>
                      <span style={{ color: t.color, fontWeight: 600, fontSize: 12 }}>{th.name}</span>
                      <span style={{ color: "#888", fontSize: 11 }}> · {th.years}</span>
                    </div>
                  ))
                ) : dim.key === "period" ? (
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{t[dim.key]}</span>
                ) : (
                  t[dim.key]
                )}
              </div>
            ))}
          </>
        ))}
      </div>
    </div>
  );
}

function TimelineView() {
  return (
    <div style={{ padding: "20px 0", overflowX: "auto" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 0, minWidth: THEORIES.length * 140, position: "relative" }}>
        {/* Timeline line */}
        <div
          style={{
            position: "absolute",
            top: 52,
            left: 70,
            right: 70,
            height: 3,
            background: "linear-gradient(90deg, #D4A574, #7EB5A6, #A0B8D8, #E8A87C, #C8A2C8, #F2B5D4, #B5D99C, #A8D8EA, #FFD97D, #E6C3E6, #B8D4E3, #F4A4A4)",
            borderRadius: 2,
          }}
        />
        {THEORIES.map((t, i) => (
          <div key={t.id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative", minWidth: 130 }}>
            <div style={{ fontSize: 11, color: "#8888aa", marginBottom: 8, fontFamily: "'JetBrains Mono', monospace", textAlign: "center" }}>
              {t.period}
            </div>
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: t.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                zIndex: 1,
                boxShadow: `0 0 12px ${t.color}44`,
              }}
            >
              {t.emoji}
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 11,
                fontWeight: 600,
                color: t.color,
                textAlign: "center",
                lineHeight: 1.4,
                padding: "0 4px",
                maxWidth: 120,
              }}
            >
              {t.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("explore");
  const [expandedTheory, setExpandedTheory] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [compareSelected, setCompareSelected] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleTheory = (id) => {
    setExpandedTheory(expandedTheory === id ? null : id);
  };

  const toggleSection = (key) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCompare = (id) => {
    setCompareSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 4 ? [...prev, id] : prev));
  };

  const filteredTheories = THEORIES.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.thinkers.some((th) => th.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      t.keyTerms.some((kt) => kt.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const tabs = [
    { id: "explore", label: "Explore", icon: "📚" },
    { id: "compare", label: "Compare", icon: "⚖️" },
    { id: "timeline", label: "Timeline", icon: "📅" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a1a",
        color: "#eee",
        fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      }}
    >
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Header */}
      <div
        style={{
          padding: "32px 24px 20px",
          textAlign: "center",
          borderBottom: "1px solid #1a1a3a",
          background: "linear-gradient(180deg, #12122e 0%, #0a0a1a 100%)",
        }}
      >
        <div style={{ fontSize: 12, letterSpacing: 4, color: "#6666aa", textTransform: "uppercase", marginBottom: 8 }}>
          UPSC Anthropology · Paper I · Topic 6
        </div>
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 32,
            fontWeight: 800,
            margin: 0,
            background: "linear-gradient(135deg, #D4A574, #A8D8EA, #F2B5D4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "0.02em",
          }}
        >
          Anthropological Theories
        </h1>
        <div style={{ fontSize: 13, color: "#8888aa", marginTop: 6 }}>Interactive Comparison & Study Tool</div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          padding: "16px 24px",
          borderBottom: "1px solid #1a1a3a",
          position: "sticky",
          top: 0,
          background: "#0a0a1a",
          zIndex: 10,
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 24px",
              borderRadius: 10,
              border: "1px solid",
              borderColor: activeTab === tab.id ? "#6666aa" : "#2a2a4a",
              background: activeTab === tab.id ? "#1a1a3e" : "transparent",
              color: activeTab === tab.id ? "#ddd" : "#6666aa",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              transition: "all 0.2s ease",
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px 60px" }}>
        {/* Search */}
        {(activeTab === "explore" || activeTab === "compare") && (
          <div style={{ marginBottom: 20 }}>
            <input
              type="text"
              placeholder="🔍 Search theories, thinkers, or terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 20px",
                borderRadius: 12,
                border: "1px solid #2a2a4a",
                background: "#12122a",
                color: "#ddd",
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}

        {/* Explore Tab */}
        {activeTab === "explore" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filteredTheories.map((theory) => (
              <TheoryCard
                key={theory.id}
                theory={theory}
                isExpanded={expandedTheory === theory.id}
                onToggle={() => toggleTheory(theory.id)}
                expandedSections={expandedSections}
                onToggleSection={toggleSection}
              />
            ))}
            {filteredTheories.length === 0 && (
              <div style={{ textAlign: "center", padding: 40, color: "#6666aa" }}>No theories match your search.</div>
            )}
          </div>
        )}

        {/* Compare Tab */}
        {activeTab === "compare" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: "#8888aa", marginBottom: 12 }}>
                Select 2–4 theories to compare side by side:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {filteredTheories.map((t) => {
                  const isSelected = compareSelected.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggleCompare(t.id)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: 10,
                        border: `2px solid ${isSelected ? t.color : "#2a2a4a"}`,
                        background: isSelected ? `${t.color}20` : "#12122a",
                        color: isSelected ? t.color : "#8888aa",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 600,
                        transition: "all 0.2s ease",
                      }}
                    >
                      {t.emoji} {t.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <CompareView selected={compareSelected} />
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === "timeline" && (
          <div>
            <div style={{ fontSize: 13, color: "#8888aa", marginBottom: 16, textAlign: "center" }}>
              Chronological evolution of anthropological thought
            </div>
            <TimelineView />
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
              {THEORIES.map((t, i) => (
                <div key={t.id} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: `${t.color}25`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {t.emoji}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: t.color }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#8888aa", fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>
                      {t.period}
                    </div>
                    <div style={{ fontSize: 13, color: "#aaa", marginTop: 6, lineHeight: 1.6 }}>{t.coreIdea}</div>
                    {i < THEORIES.length - 1 && (
                      <div style={{ fontSize: 12, color: "#6666aa", marginTop: 8, fontStyle: "italic" }}>
                        {i === 0 && "↓ Reaction: Diffusionists said similarities come from borrowing, not independent evolution"}
                        {i === 1 && "↓ Reaction: Boas rejected BOTH grand schemes — study each culture on its own terms"}
                        {i === 2 && "↓ Shift: From history to function — why does a practice exist NOW?"}
                        {i === 3 && "↓ Extension: From individual needs to social structure maintenance"}
                        {i === 4 && "↓ Bridge: Anthropology meets psychology — how does culture shape the mind?"}
                        {i === 5 && "↓ Revival: Evolution is back, but multilinear and scientific this time"}
                        {i === 6 && "↓ Deeper: From surface functions to deep mental structures"}
                        {i === 7 && "↓ Counter: Ideas don't matter — material conditions determine culture"}
                        {i === 8 && "↓ Counter: Material conditions don't matter — MEANING determines culture"}
                        {i === 9 && "↓ Narrow focus: Culture is a cognitive system of classifications"}
                        {i === 10 && "↓ Rupture: Can we even 'know' other cultures objectively?"}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
