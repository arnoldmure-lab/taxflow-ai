import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const text = (path) => readFileSync(join(root, path), "utf8");

const server = `const html = ${JSON.stringify(text("index.html"))};
const css = ${JSON.stringify(text("styles.css"))};
const appJs = ${JSON.stringify(text("app.js"))};

const baseHeaders = {
  "content-security-policy": "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...baseHeaders, "content-type": "application/json; charset=utf-8" }
  });
}

function safeDemoReply({ message, language, flow }) {
  const isFrench = language === "fr";
  const sensitive = /password|mot de passe|bank|bancaire|card|carte|pin|otp|code/i.test(message);
  if (sensitive) {
    return isFrench
      ? "Pour votre sécurité, ne transmettez aucun mot de passe, code, numéro de carte ou donnée bancaire. Utilisez les choix guidés ou demandez l’aide d’un agent habilité."
      : "For your safety, do not share any password, code, card number, or banking information. Use the guided options or request help from an authorized officer.";
  }
  if (flow === "payment") {
    return isFrench
      ? "Pour préparer un télépaiement, vérifiez d’abord l’identifiant fiscal, l’obligation et la période, puis l’existence de la déclaration ou de l’avis correspondant. Cette démonstration ne traite aucun paiement réel."
      : "To prepare a digital payment, first check the taxpayer identifier, obligation and period, then confirm that the related declaration or assessment exists. This demo does not process real payments.";
  }
  return isFrench
    ? "Pour préparer une immatriculation, identifiez le profil, le type de demande, le lieu d’activité et les justificatifs disponibles. Les exigences de cette démonstration sont fictives et doivent être confirmées par l’administration compétente."
    : "To prepare a registration, identify the profile, request type, activity location, and available supporting information. These demo requirements are fictional and must be confirmed by the competent administration.";
}

async function callOpenAI(payload, env) {
  const system = \`You are TaxFlow AI, a governed public-service assistant for a fictional francophone tax administration.
Help with only two journeys: taxpayer registration and digital tax payment.
Never request or accept passwords, OTP codes, bank card numbers, bank account details, real tax identifiers, or real identity-document numbers.
Never invent binding tax law, tax amounts, deadlines, or official eligibility.
Explicitly label configured demo rules as fictional. Escalate legal, sensitive, identity, fraud, rejected-payment, and unresolved technical cases to an authorized human officer.
Answer in the requested language, in at most 90 words, with a practical next step.
AI guides; authorized officials decide.\`;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "authorization": \`Bearer \${env.OPENAI_API_KEY}\`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-5.6",
      instructions: system,
      input: JSON.stringify(payload),
      max_output_tokens: 220
    })
  });
  if (!response.ok) throw new Error("OpenAI request failed");
  const data = await response.json();
  return data.output_text || data.output?.flatMap((item) => item.content || []).find((item) => item.type === "output_text")?.text;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/api/assist") {
      let payload;
      try {
        payload = await request.json();
      } catch {
        return json({ error: "Invalid request" }, 400);
      }
      if (!payload?.message || typeof payload.message !== "string" || payload.message.length > 500) {
        return json({ error: "Message is required and must be under 500 characters" }, 400);
      }
      if (env.OPENAI_API_KEY) {
        try {
          const reply = await callOpenAI(payload, env);
          if (reply) return json({ reply, engine: "gpt-5.6" });
        } catch {
          // Fall back to the controlled demo guidance without exposing provider errors.
        }
      }
      return json({ reply: safeDemoReply(payload), engine: "guided-demo" });
    }
    if (url.pathname === "/styles.css") {
      return new Response(css, { headers: { ...baseHeaders, "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (url.pathname === "/app.js") {
      return new Response(appJs, { headers: { ...baseHeaders, "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    return new Response(html, { headers: { ...baseHeaders, "content-type": "text/html; charset=utf-8" } });
  }
};`;

mkdirSync(join(root, "server"), { recursive: true });
writeFileSync(join(root, "server/index.js"), server);
