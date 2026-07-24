if (document.querySelector("#plantPhoto")) {
document.body.classList.add("cura-app");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const contrastToggle = document.querySelector("#contrastToggle");
const photoInput = document.querySelector("#plantPhoto");
const preview = document.querySelector("#preview");
const plantResults = document.querySelector("#plantResults");
const libraryGrid = document.querySelector("#libraryGrid");
const audioDock = document.querySelector("#audioDock");
const audioTitle = document.querySelector("#audioTitle");
const audioText = document.querySelector("#audioText");
const stopAudio = document.querySelector("#stopAudio");
const voiceBank = document.querySelector("#voiceBank");
const deviceVoices = document.querySelector("#deviceVoices");

const plants = [
  {
    name: "Andiroba",
    scientific: "Carapa guianensis",
    community: "Comunidade São Miguel do Rio Verde",
    origin: "Relato do Pajé Aruã, margem do Rio Verde",
    confidence: 92,
    variant: "andiroba",
    image: "assets/andiroba.jpg",
    uses: "óleo tradicional para massagens, cuidado da pele e proteção contra insetos.",
    care: "coletar sementes caídas, sem derrubar frutos verdes, e armazenar longe de umidade.",
    history: "a árvore é lembrada como guardiã das trilhas, usada em noites de pesca e viagens pelo rio."
  },
  {
    name: "Copaíba",
    scientific: "Copaifera officinalis",
    community: "Aldeia Arapium do Igarapé Claro",
    origin: "Memória oral da Pajé Yara, casa de cura comunitária",
    confidence: 88,
    variant: "copaiba",
    image: "assets/copaiba02.jpg",
    uses: "resina usada em pequenas quantidades para cuidados externos e preparo orientado por anciãos.",
    care: "retirar a resina com manejo controlado e deixar a árvore descansar por muitos ciclos de lua.",
    history: "é conhecida como árvore de conselho, procurada antes de longas caminhadas na mata."
  },
  {
    name: "Jambu",
    scientific: "Acmella oleracea",
    community: "Comunidade Terra Firme do Uaicurapá",
    origin: "Registro de Dona Celina e Pajé Tainã, roça medicinal",
    confidence: 84,
    variant: "jambu",
    image: "assets/jambu.webp",
    uses: "folhas usadas na alimentação e em saberes locais ligados à sensação de dormência na boca.",
    care: "cultivar em canteiros úmidos, colher folhas novas e lavar bem antes do preparo.",
    history: "aparece em festas, caldos e conversas de quintal, conectando cura, alimento e alegria."
  },
  {
    name: "Unha-de-gato",
    scientific: "Uncaria tomentosa",
    community: "Comunidade São Miguel do Rio Verde",
    origin: "Relato do Pajé Aruã com autorização do conselho comunitário",
    confidence: 81,
    variant: "unha",
    image: "assets/unha-de-gato.jpg",
    uses: "casca e cipó são citados em banhos e preparos tradicionais acompanhados por orientação local.",
    care: "não arrancar a raiz; retirar pequenos trechos do cipó e preservar a planta-mãe.",
    history: "recebe esse nome pelos espinhos curvos e pela força atribuída aos caminhos de subida."
  },
  {
    name: "Corama",
    scientific: "Bryophyllum pinnatum",
    community: "Aldeia Arapium do Igarapé Claro",
    origin: "Relato da Pajé Yara durante oficina de plantas do quintal",
    confidence: 79,
    variant: "pirarucu",
    image: "assets/pirarucu-caa.jpeg",
    uses: "folhas frescas aparecem em compressas e práticas de cuidado ensinadas em família.",
    care: "plantar por mudas, evitar sol forte no começo e não usar folhas manchadas.",
    history: "é chamada de planta que pega vida fácil, porque brota de pequenas partes da folha."
  }
];

const voiceProfiles = [
  {
    id: "aruã",
    name: "Ancião Aruã",
    origin: "Margem do Rio Verde",
    tone: "grave, lento e acolhedor",
    rate: 0.7,
    pitch: 0.58,
    sample: "Eu falo devagar para que cada palavra caminhe junto com a memória da floresta."
  },
  {
    id: "tupana",
    name: "Guardião Tupana",
    origin: "Casa de cura comunitária",
    tone: "firme, profundo e cerimonial",
    rate: 0.66,
    pitch: 0.54,
    sample: "Antes de usar uma planta, escute sua história, sua origem e o cuidado dos mais velhos."
  },
  {
    id: "uirapuru",
    name: "Mestre Uirapuru",
    origin: "Trilha do igarapé",
    tone: "calmo, narrativo e pausado",
    rate: 0.76,
    pitch: 0.64,
    sample: "O conhecimento nasce da observação, da escuta e do respeito pela comunidade."
  },
  {
    id: "karu",
    name: "Ancião Karu",
    origin: "Terra Firme do Uaicurapá",
    tone: "baixo, suave e paciente",
    rate: 0.72,
    pitch: 0.6,
    sample: "Cada folha tem seu tempo, e cada tempo pede cuidado para não ferir a mata."
  }
];

let lastObjectUrl = null;
let selectedVoiceProfileId = voiceProfiles[0].id;

function openTab(tabId) {
  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.tab === tabId));
  panels.forEach((panel) => panel.classList.toggle("is-active", panel.id === tabId));
  document.querySelector(`#${tabId}`).focus({ preventScroll: true });
}

function plantArt(plant) {
  if (plant.image) {
    return `<img class="plant-photo" src="${plant.image}" alt="Foto de ${plant.name}">`;
  }

  return `
    <div class="plant-art ${plant.variant}" aria-label="Ilustração de ${plant.name}">
      <span></span><span></span><span></span>
    </div>
  `;
}

function renderPlantCard(plant, index, compact = false) {
  const card = document.createElement("article");
  card.className = compact ? "plant-card compact" : "plant-card";
  card.innerHTML = `
    <button class="plant-image" type="button" aria-label="Ouvir voz do ancião indígena sobre ${plant.name}">
      ${plantArt(plant)}
    </button>
    <div class="plant-copy">
      <div class="match-row">
        <strong>${plant.name}</strong>
        ${compact ? "" : `<span>${plant.confidence - index * 5}% parecido</span>`}
      </div>
      <em>${plant.scientific}</em>
      <p>${plant.community}</p>
      <small>${plant.origin}</small>
    </div>
  `;
  card.querySelector(".plant-image").addEventListener("click", () => playPajeVoice(plant));
  return card;
}

function renderResults(seed = 0) {
  const ordered = [...plants].sort((a, b) => {
    const aScore = Math.abs(hashText(a.name) - seed);
    const bScore = Math.abs(hashText(b.name) - seed);
    return aScore - bScore;
  });
  plantResults.innerHTML = "";
  ordered.slice(0, 3).forEach((plant, index) => {
    plantResults.appendChild(renderPlantCard(plant, index));
  });
}

function renderLibrary() {
  libraryGrid.innerHTML = "";
  plants.forEach((plant) => libraryGrid.appendChild(renderPlantCard(plant, 0, true)));
}

function hashText(text) {
  return [...text].reduce((total, char) => total + char.charCodeAt(0), 0) % 100;
}

function handlePhoto(file) {
  if (!file) return;

  if (lastObjectUrl) {
    URL.revokeObjectURL(lastObjectUrl);
  }

  lastObjectUrl = URL.createObjectURL(file);
  preview.innerHTML = `<img src="${lastObjectUrl}" alt="Foto selecionada para identificação">`;
  const seed = hashText(`${file.name}-${file.size}-${file.lastModified}`);
  renderResults(seed);
}

function playPajeVoice(plant) {
  const profile = getSelectedVoiceProfile();
  const text = `${profile.name}, voz masculina com cadência ${profile.tone}. Esta planta é ${plant.name}, também registrada como ${plant.scientific}. Na comunidade ${plant.community}, aprendemos que seu uso tradicional envolve ${plant.uses} O cuidado é ${plant.care} Sua história diz que ${plant.history} Origem do conhecimento: ${plant.origin}.`;

  audioDock.hidden = false;
  audioTitle.textContent = `${profile.name} sobre ${plant.name}`;
  audioText.textContent = text;

  if (!("speechSynthesis" in window)) {
    audioText.textContent = `${text} A leitura por voz não está disponível neste dispositivo.`;
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "pt-BR";
  utterance.rate = profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = 1;
  utterance.voice = chooseAncestralVoice();
  window.speechSynthesis.speak(utterance);
}

function getSelectedVoiceProfile() {
  return voiceProfiles.find((profile) => profile.id === selectedVoiceProfileId) || voiceProfiles[0];
}

function chooseAncestralVoice() {
  const portugueseVoices = getPortugueseVoices();
  const maleVoice = portugueseVoices.find((voice) =>
    /male|homem|masculin|masculina|antonio|antônio|daniel|felipe|ricardo|paulo|carlos|joão|joao|brasil/i.test(voice.name)
  );
  const naturalVoice = portugueseVoices.find((voice) =>
    /brasil|brazil|natural|google|microsoft/i.test(voice.name)
  );

  return maleVoice || naturalVoice || portugueseVoices[0] || null;
}

function getPortugueseVoices() {
  if (!("speechSynthesis" in window)) {
    return [];
  }
  return window.speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith("pt"));
}

function isLikelyMaleVoice(voice) {
  return /male|homem|masculin|masculina|antonio|antônio|daniel|felipe|ricardo|paulo|carlos|joão|joao|lucas|marcelo|brasil/i.test(voice.name);
}

function renderVoiceBank() {
  if (!voiceBank) return;

  voiceBank.innerHTML = "";
  voiceProfiles.forEach((profile) => {
    const card = document.createElement("article");
    card.className = "voice-card";
    card.classList.toggle("is-selected", profile.id === selectedVoiceProfileId);
    card.innerHTML = `
      <div>
        <span class="voice-avatar" aria-hidden="true">${profile.name.slice(0, 1)}</span>
        <h3>${profile.name}</h3>
        <p>${profile.origin}</p>
        <small>${profile.tone}</small>
      </div>
      <div class="voice-actions">
        <button class="secondary-action" type="button" data-preview="${profile.id}">Ouvir exemplo</button>
        <button class="primary-action" type="button" data-select="${profile.id}">${profile.id === selectedVoiceProfileId ? "Selecionado" : "Selecionar"}</button>
      </div>
    `;
    voiceBank.appendChild(card);
  });

  voiceBank.querySelectorAll("[data-select]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedVoiceProfileId = button.dataset.select;
      renderVoiceBank();
    });
  });

  voiceBank.querySelectorAll("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => previewVoiceProfile(button.dataset.preview));
  });
}

function previewVoiceProfile(profileId) {
  const profile = voiceProfiles.find((item) => item.id === profileId) || getSelectedVoiceProfile();
  selectedVoiceProfileId = profile.id;
  renderVoiceBank();

  audioDock.hidden = false;
  audioTitle.textContent = `Exemplo - ${profile.name}`;
  audioText.textContent = profile.sample;

  if (!("speechSynthesis" in window)) {
    audioText.textContent = `${profile.sample} A leitura por voz não está disponível neste dispositivo.`;
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(profile.sample);
  utterance.lang = "pt-BR";
  utterance.rate = profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = 1;
  utterance.voice = chooseAncestralVoice();
  window.speechSynthesis.speak(utterance);
}

function renderDeviceVoices() {
  if (!deviceVoices) return;

  const voices = getPortugueseVoices().filter(isLikelyMaleVoice);
  if (!voices.length) {
    deviceVoices.innerHTML = "<span>Nenhuma voz masculina em português foi carregada ainda neste aparelho. Instale ou ative uma voz masculina de português nas configurações de fala do Android/navegador.</span>";
    return;
  }

  deviceVoices.innerHTML = voices.map((voice) => {
    return `<span>${voice.name} · ${voice.lang} · voz masculina</span>`;
  }).join("");
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
    renderDeviceVoices();
  };
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => openTab(tab.dataset.tab));
});

contrastToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("high-contrast");
  contrastToggle.setAttribute("aria-pressed", String(enabled));
});

photoInput.addEventListener("change", (event) => {
  handlePhoto(event.target.files[0]);
});

stopAudio.addEventListener("click", () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  audioDock.hidden = true;
});

renderResults(42);
renderLibrary();
renderVoiceBank();
renderDeviceVoices();
} else {
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const scoreEl = document.querySelector("#score");
const gameNameEl = document.querySelector("#gameName");
const helperTextEl = document.querySelector("#helperText");
const questionTextEl = document.querySelector("#questionText");
const answersEl = document.querySelector("#answers");
const feedbackEl = document.querySelector("#feedback");
const charactersEl = document.querySelector("#characters");
const contrastToggle = document.querySelector("#contrastToggle");

const characters = [
  {
    name: "Ana Navegadora",
    symbol: "A",
    color: "#0057a8",
    text: "Ajuda a escolher caminhos de estudo e comemora cada avanço."
  },
  {
    name: "Numérico",
    symbol: "+",
    color: "#e30613",
    text: "Cria desafios de adição, subtração e multiplicação."
  },
  {
    name: "Geo Parintins",
    symbol: "△",
    color: "#1f8a4c",
    text: "Mostra formas, lados, vértices e padrões do cotidiano."
  },
  {
    name: "Lia Libras",
    symbol: "L",
    color: "#f7b500",
    text: "Lembra que aprender também precisa ser visual, claro e acessível."
  }
];

const games = {
  calculo: {
    name: "Cálculo Rápido",
    helper: "Numérico preparou uma conta para você.",
    makeQuestion() {
      const a = randomInt(4, 12);
      const b = randomInt(2, 9);
      const operations = [
        { sign: "+", result: a + b },
        { sign: "-", result: a - b },
        { sign: "x", result: a * b }
      ];
      const chosen = operations[randomInt(0, operations.length - 1)];
      return buildQuestion(`Quanto é ${a} ${chosen.sign} ${b}?`, chosen.result);
    }
  },
  formas: {
    name: "Caça-Formas",
    helper: "Geo Parintins quer saber se você reconhece as formas.",
    makeQuestion() {
      const shapes = [
        { question: "Qual forma tem 3 lados?", answer: "Triângulo", options: ["Triângulo", "Quadrado", "Círculo", "Retângulo"] },
        { question: "Qual forma não possui lados retos?", answer: "Círculo", options: ["Círculo", "Losango", "Trapézio", "Quadrado"] },
        { question: "Qual forma tem 4 lados iguais?", answer: "Quadrado", options: ["Quadrado", "Triângulo", "Círculo", "Pentágono"] },
        { question: "Qual forma lembra uma pipa geométrica?", answer: "Losango", options: ["Losango", "Círculo", "Retângulo", "Triângulo"] }
      ];
      const item = shapes[randomInt(0, shapes.length - 1)];
      return { text: item.question, correct: item.answer, options: shuffle(item.options) };
    }
  },
  sequencia: {
    name: "Sequência SESI",
    helper: "Ana encontrou um padrão no caminho. Complete a sequência.",
    makeQuestion() {
      const start = randomInt(1, 8);
      const step = randomInt(2, 6);
      const answer = start + step * 4;
      return buildQuestion(`Complete: ${start}, ${start + step}, ${start + step * 2}, ${start + step * 3}, ?`, answer);
    }
  }
};

let currentGame = "calculo";
let currentQuestion = null;
let score = 0;

function openTab(tabId) {
  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.tab === tabId));
  panels.forEach((panel) => panel.classList.toggle("is-active", panel.id === tabId));
  document.querySelector(`#${tabId}`).focus({ preventScroll: true });
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(values) {
  return [...values].sort(() => Math.random() - 0.5);
}

function buildQuestion(text, correct) {
  const distractors = new Set();
  while (distractors.size < 3) {
    const offset = randomInt(-8, 8);
    if (offset !== 0) {
      distractors.add(correct + offset);
    }
  }
  return {
    text,
    correct: String(correct),
    options: shuffle([String(correct), ...Array.from(distractors).map(String)])
  };
}

function renderQuestion() {
  const game = games[currentGame];
  currentQuestion = game.makeQuestion();
  gameNameEl.textContent = game.name;
  helperTextEl.textContent = game.helper;
  questionTextEl.textContent = currentQuestion.text;
  feedbackEl.textContent = "";
  answersEl.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(option));
    answersEl.appendChild(button);
  });
}

function checkAnswer(answer) {
  const isCorrect = answer === currentQuestion.correct;
  if (isCorrect) {
    score += 10;
    feedbackEl.textContent = "Resposta correta! Você ganhou 10 pontos.";
  } else {
    feedbackEl.textContent = `Quase. A resposta certa é ${currentQuestion.correct}.`;
  }
  scoreEl.textContent = String(score);
}

function speakQuestion() {
  if (!("speechSynthesis" in window)) {
    feedbackEl.textContent = "Leitura por voz não está disponível neste dispositivo.";
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(`${helperTextEl.textContent} ${questionTextEl.textContent}`);
  utterance.lang = "pt-BR";
  window.speechSynthesis.speak(utterance);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => openTab(tab.dataset.tab));
});

document.querySelectorAll("[data-open-tab]").forEach((button) => {
  button.addEventListener("click", () => openTab(button.dataset.openTab));
});

document.querySelectorAll(".game-choice").forEach((button) => {
  button.addEventListener("click", () => {
    currentGame = button.dataset.game;
    document.querySelectorAll(".game-choice").forEach((choice) => {
      choice.classList.toggle("is-active", choice === button);
    });
    renderQuestion();
  });
});

document.querySelector("#nextQuestion").addEventListener("click", renderQuestion);
document.querySelector("#listenQuestion").addEventListener("click", speakQuestion);

contrastToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("high-contrast");
  contrastToggle.setAttribute("aria-pressed", String(enabled));
});

characters.forEach((character) => {
  const card = document.createElement("article");
  card.className = "character-card";
  card.innerHTML = `
    <div class="character-art" style="background:${character.color}" aria-hidden="true">${character.symbol}</div>
    <h3>${character.name}</h3>
    <p>${character.text}</p>
  `;
  charactersEl.appendChild(card);
});

renderQuestion();
}
