const copy = {
  en: {
    eyebrow: "Conversational public service",
    headline: "Tax services, made clear.",
    lead: "Guided registration and digital-payment support for taxpayers. Simple cases move faster; sensitive cases stay with authorized officers.",
    guardrail1: "No passwords", guardrail2: "Synthetic data only", guardrail3: "Human validation",
    impactLabel: "Designed to reduce", impact1: "Office visits", impact2: "Incomplete requests", impact3: "Resolution time",
    chooseJourney: "Choose a journey", registrationTitle: "Register as a taxpayer", registrationMeta: "About 4 minutes",
    paymentTitle: "Pay a tax obligation", paymentMeta: "About 3 minutes", privacyTitle: "Demo safely",
    privacyText: "Never enter real identity, tax, banking, password, or authentication data.",
    guidedAssistant: "Guided assistant", microcopy: "Guidance only. Configured rules and officer review prevail over AI suggestions.",
    questionPlaceholder: "Ask a general question about this step…", sendQuestion: "Send question", guidedDemo: "Guided demo",
    caseSummary: "Case summary", journey: "Journey", profile: "Profile", readiness: "Readiness", controls: "Controls",
    control1: "No sensitive credentials requested", control2: "Human decision authority preserved", control3: "Required information being checked",
    restart: "Restart journey", governedEyebrow: "Governed by design", governedTitle: "AI assists. Officers decide.",
    step1Title: "Understand", step1Text: "Identify the taxpayer’s intent in plain language.",
    step2Title: "Guide", step2Text: "Ask only the questions relevant to the selected journey.",
    step3Title: "Structure", step3Text: "Turn unresolved conversations into actionable cases.",
    step4Title: "Review", step4Text: "Keep binding tax decisions with authorized officials.",
    footerNote: "Fictional rules and synthetic demonstration data only."
  },
  fr: {
    eyebrow: "Service public conversationnel", headline: "La fiscalité, en plus clair.",
    lead: "Un accompagnement guidé pour l’immatriculation et le télépaiement. Les cas simples avancent plus vite ; les décisions sensibles restent aux agents habilités.",
    guardrail1: "Aucun mot de passe", guardrail2: "Données fictives uniquement", guardrail3: "Validation humaine",
    impactLabel: "Conçu pour réduire", impact1: "Déplacements", impact2: "Dossiers incomplets", impact3: "Temps de résolution",
    chooseJourney: "Choisissez une démarche", registrationTitle: "M’immatriculer", registrationMeta: "Environ 4 minutes",
    paymentTitle: "Payer une obligation", paymentMeta: "Environ 3 minutes", privacyTitle: "Tester sans risque",
    privacyText: "Ne saisissez aucune donnée réelle d’identité, fiscale, bancaire ou d’authentification.",
    guidedAssistant: "Assistant guidé", microcopy: "Information générale uniquement. Les règles configurées et la revue humaine prévalent sur les suggestions de l’IA.",
    questionPlaceholder: "Posez une question générale sur cette étape…", sendQuestion: "Envoyer la question", guidedDemo: "Démo guidée",
    caseSummary: "Résumé du dossier", journey: "Démarche", profile: "Profil", readiness: "État", controls: "Contrôles",
    control1: "Aucun identifiant sensible demandé", control2: "Autorité de décision humaine préservée", control3: "Informations requises en cours de vérification",
    restart: "Recommencer", governedEyebrow: "Gouverné dès la conception", governedTitle: "L’IA assiste. Les agents décident.",
    step1Title: "Comprendre", step1Text: "Identifier l’intention du contribuable en langage simple.",
    step2Title: "Guider", step2Text: "Poser uniquement les questions utiles à la démarche.",
    step3Title: "Structurer", step3Text: "Transformer les blocages en dossiers exploitables.",
    step4Title: "Examiner", step4Text: "Réserver les décisions fiscales aux agents habilités.",
    footerNote: "Règles fictives et données de démonstration uniquement."
  }
};

const flows = {
  registration: {
    titles: { en: "Taxpayer registration", fr: "Immatriculation fiscale" },
    journey: { en: "Registration", fr: "Immatriculation" },
    steps: [
      {
        q: { en: "I’ll help you prepare a registration request. What best describes the taxpayer?", fr: "Je vais vous aider à préparer une demande d’immatriculation. Quel profil décrit le mieux le contribuable ?" },
        options: [
          { value: "Individual with an activity", en: "Individual with an activity", fr: "Personne physique avec activité" },
          { value: "Company or organization", en: "Company or organization", fr: "Société ou organisation" },
          { value: "I am not sure", en: "I am not sure", fr: "Je ne suis pas sûr" }
        ],
        key: "profile"
      },
      {
        q: { en: "Is this a first registration or an update to an existing taxpayer record?", fr: "S’agit-il d’une première immatriculation ou de la mise à jour d’un dossier existant ?" },
        options: [
          { value: "First registration", en: "First registration", fr: "Première immatriculation" },
          { value: "Update", en: "Update existing record", fr: "Mettre à jour un dossier" },
          { value: "Unknown", en: "I do not know", fr: "Je ne sais pas" }
        ],
        key: "requestType"
      },
      {
        q: { en: "Where will the main activity take place?", fr: "Où l’activité principale sera-t-elle exercée ?" },
        options: [
          { value: "Capital city", en: "Capital city", fr: "Capitale" },
          { value: "Regional center", en: "Regional center", fr: "Centre régional" },
          { value: "Remote area", en: "Remote or rural area", fr: "Zone éloignée ou rurale" }
        ],
        key: "location"
      },
      {
        q: { en: "Which supporting information is available for this demonstration?", fr: "Quelles informations justificatives sont disponibles pour cette démonstration ?" },
        options: [
          { value: "Identity and activity evidence", en: "Identity + activity evidence", fr: "Identité + preuve d’activité" },
          { value: "Identity only", en: "Identity only", fr: "Identité uniquement" },
          { value: "Nothing prepared", en: "Nothing prepared yet", fr: "Rien n’est encore préparé" }
        ],
        key: "evidence"
      },
      {
        q: { en: "How would you like to continue?", fr: "Comment souhaitez-vous poursuivre ?" },
        options: [
          { value: "Generate checklist", en: "Generate my checklist", fr: "Générer ma checklist" },
          { value: "Ask an officer", en: "Prepare a request for an officer", fr: "Préparer une demande à un agent" }
        ],
        key: "outcome"
      }
    ]
  },
  payment: {
    titles: { en: "Digital tax payment", fr: "Télépaiement fiscal" },
    journey: { en: "Digital payment", fr: "Télépaiement" },
    steps: [
      {
        q: { en: "I’ll help you understand the payment journey. Do you already have a taxpayer identifier?", fr: "Je vais vous guider dans le télépaiement. Disposez-vous déjà d’un identifiant fiscal ?" },
        options: [
          { value: "Identifier available", en: "Yes, for this demo", fr: "Oui, pour cette démonstration" },
          { value: "No identifier", en: "No", fr: "Non" },
          { value: "Unknown identifier", en: "I am not sure", fr: "Je ne suis pas sûr" }
        ],
        key: "profile"
      },
      {
        q: { en: "What do you want to pay?", fr: "Que souhaitez-vous payer ?" },
        options: [
          { value: "Periodic tax", en: "A periodic tax obligation", fr: "Une obligation périodique" },
          { value: "Assessment notice", en: "An assessment or notice", fr: "Un avis ou une imposition" },
          { value: "Other payment", en: "Another public payment", fr: "Un autre paiement public" }
        ],
        key: "obligation"
      },
      {
        q: { en: "Has the related declaration or assessment been completed?", fr: "La déclaration ou l’imposition correspondante est-elle établie ?" },
        options: [
          { value: "Completed", en: "Yes", fr: "Oui" },
          { value: "Not completed", en: "Not yet", fr: "Pas encore" },
          { value: "Not applicable", en: "Not applicable / unsure", fr: "Non applicable / incertain" }
        ],
        key: "declaration"
      },
      {
        q: { en: "What is preventing the payment?", fr: "Qu’est-ce qui bloque le paiement ?" },
        options: [
          { value: "Need instructions", en: "I need the steps", fr: "J’ai besoin des étapes" },
          { value: "Missing reference", en: "Missing payment reference", fr: "Référence de paiement manquante" },
          { value: "Technical error", en: "Technical error", fr: "Erreur technique" },
          { value: "Payment rejected", en: "Payment was rejected", fr: "Paiement rejeté" }
        ],
        key: "blocker"
      },
      {
        q: { en: "Choose the safest next action.", fr: "Choisissez la prochaine action la plus sûre." },
        options: [
          { value: "Generate steps", en: "Generate next steps", fr: "Générer les prochaines étapes" },
          { value: "Ask an officer", en: "Prepare an assistance case", fr: "Préparer un dossier d’assistance" }
        ],
        key: "outcome"
      }
    ]
  }
};

let language = "en";
let flowName = "registration";
let stepIndex = 0;
let caseData = {};

const conversation = document.getElementById("conversation");
const answers = document.getElementById("answers");
const flowTitle = document.getElementById("flow-title");
const progressLabel = document.getElementById("progress-label");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.getElementById("progress-bar");
const caseStatus = document.getElementById("case-status");
const summaryJourney = document.getElementById("summary-journey");
const summaryProfile = document.getElementById("summary-profile");
const summaryReadiness = document.getElementById("summary-readiness");
const freeform = document.getElementById("freeform");
const engineBadge = document.getElementById("engine-badge");

function addMessage(text, role = "assistant") {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  conversation.append(message);
  conversation.scrollTop = conversation.scrollHeight;
}

function renderStep() {
  const flow = flows[flowName];
  const step = flow.steps[stepIndex];
  flowTitle.textContent = flow.titles[language];
  summaryJourney.textContent = flow.journey[language];
  const count = flow.steps.length;
  const percent = Math.round(((stepIndex + 1) / count) * 100);
  progressLabel.textContent = language === "en" ? `Step ${stepIndex + 1} of ${count}` : `Étape ${stepIndex + 1} sur ${count}`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  addMessage(step.q[language]);
  answers.replaceChildren();
  step.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = option[language];
    button.addEventListener("click", () => selectAnswer(option));
    answers.append(button);
  });
  updateSummary();
}

function selectAnswer(option) {
  const step = flows[flowName].steps[stepIndex];
  caseData[step.key] = option.value;
  addMessage(option[language], "user");
  answers.replaceChildren();
  if (stepIndex < flows[flowName].steps.length - 1) {
    stepIndex += 1;
    window.setTimeout(renderStep, 220);
  } else {
    window.setTimeout(renderOutcome, 220);
  }
  updateSummary();
}

function renderOutcome() {
  const officer = caseData.outcome === "Ask an officer";
  const incompleteRegistration = flowName === "registration" && caseData.evidence !== "Identity and activity evidence";
  const paymentBlock = flowName === "payment" && ["No identifier", "Unknown identifier"].includes(caseData.profile);
  const mustReview = officer || incompleteRegistration || paymentBlock || caseData.blocker === "Technical error" || caseData.blocker === "Payment rejected";

  const intro = language === "en"
    ? (mustReview ? "Your case needs a human review. I prepared a structured handoff." : "Your demonstration checklist is ready.")
    : (mustReview ? "Votre dossier nécessite une revue humaine. J’ai préparé une transmission structurée." : "Votre checklist de démonstration est prête.");
  addMessage(intro);

  const details = document.createElement("div");
  details.className = "message notice";
  const entries = Object.entries(caseData).map(([key, value]) => `${key}: ${value}`).join("\n");
  details.textContent = `${language === "en" ? "CASE SUMMARY" : "RÉSUMÉ DU DOSSIER"}\n${entries}\n\n${language === "en" ? "No real data collected. An authorized officer must confirm any official next step." : "Aucune donnée réelle collectée. Un agent habilité doit confirmer toute suite officielle."}`;
  conversation.append(details);

  caseStatus.textContent = mustReview ? (language === "en" ? "Officer review" : "Revue agent") : (language === "en" ? "Checklist ready" : "Checklist prête");
  summaryReadiness.textContent = mustReview ? (language === "en" ? "Human review required" : "Revue humaine requise") : (language === "en" ? "Ready for next step" : "Prêt pour la suite");
  answers.replaceChildren();
  progressBar.style.width = "100%";
  progressPercent.textContent = "100%";
}

function updateSummary() {
  summaryProfile.textContent = caseData.profile || (language === "en" ? "Not provided" : "Non renseigné");
  if (Object.keys(caseData).length === 0) {
    summaryReadiness.textContent = language === "en" ? "Checking" : "En vérification";
    caseStatus.textContent = language === "en" ? "In progress" : "En cours";
  } else {
    summaryReadiness.textContent = language === "en" ? `${Object.keys(caseData).length} checks captured` : `${Object.keys(caseData).length} éléments saisis`;
  }
}

function startFlow(name) {
  flowName = name;
  stepIndex = 0;
  caseData = {};
  conversation.replaceChildren();
  answers.replaceChildren();
  document.querySelectorAll(".journey-card").forEach((card) => card.classList.toggle("active", card.dataset.flow === name));
  renderStep();
}

async function askAssistant(message) {
  addMessage(message, "user");
  freeform.value = "";
  addMessage(language === "en" ? "Checking the safest guidance…" : "Vérification de la réponse la plus sûre…", "notice");
  const pending = conversation.lastElementChild;
  try {
    const response = await fetch("/api/assist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message, language, flow: flowName, caseData })
    });
    const data = await response.json();
    pending.remove();
    engineBadge.textContent = data.engine === "gpt-5.6" ? "GPT-5.6" : (language === "en" ? "Guided demo" : "Démo guidée");
    addMessage(data.reply);
  } catch {
    pending.remove();
    addMessage(language === "en"
      ? "The AI service is temporarily unavailable. Please continue with the guided options or request human assistance."
      : "Le service IA est temporairement indisponible. Poursuivez avec les choix guidés ou demandez une assistance humaine.", "notice");
  }
}

document.querySelectorAll(".journey-card").forEach((card) => card.addEventListener("click", () => startFlow(card.dataset.flow)));
document.getElementById("restart").addEventListener("click", () => startFlow(flowName));
document.getElementById("freeform-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = freeform.value.trim();
  if (message) askAssistant(message);
});
document.getElementById("language-toggle").addEventListener("click", () => {
  language = language === "en" ? "fr" : "en";
  document.documentElement.lang = language;
  document.getElementById("language-toggle").textContent = language === "en" ? "FR" : "EN";
  document.querySelectorAll("[data-copy]").forEach((node) => { node.textContent = copy[language][node.dataset.copy]; });
  document.querySelectorAll("[data-copy-placeholder]").forEach((node) => { node.placeholder = copy[language][node.dataset.copyPlaceholder]; });
  document.querySelectorAll("[data-copy-aria]").forEach((node) => { node.setAttribute("aria-label", copy[language][node.dataset.copyAria]); });
  if (engineBadge.textContent !== "GPT-5.6") engineBadge.textContent = copy[language].guidedDemo;
  startFlow(flowName);
});

startFlow("registration");
