// ERIC ACADEMY — Supabase Edge Function: generate-quiz
// Secret requis côté serveur : OPENAI_API_KEY
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method !== "POST") return json({ error: "Méthode non autorisée." }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const openaiKey = Deno.env.get("OPENAI_API_KEY");
  if (!url || !anon || !openaiKey) return json({ error: "Configuration serveur incomplète." }, 500);

  const auth = req.headers.get("Authorization");
  if (!auth) return json({ error: "Connecte-toi pour utiliser le générateur." }, 401);
  const supabase = createClient(url, anon, { global: { headers: { Authorization: auth } } });
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return json({ error: "Session invalide. Reconnecte-toi." }, 401);

  let body: { text?: string; courseTitle?: string; mode?: string; count?: number };
  try { body = await req.json(); } catch { return json({ error: "Données invalides." }, 400); }
  const text = (body.text || "").trim();
  if (text.length < 80) return json({ error: "Ajoute un cours contenant au moins 80 caractères." }, 400);
  if (text.length > 30000) return json({ error: "Le cours est trop long. Limite : 30 000 caractères." }, 413);
  const count = Math.min(10, Math.max(3, Number(body.count) || 6));
  const mode = ["quiz", "vf", "challenge", "revision"].includes(body.mode || "") ? body.mode! : "quiz";

  const prompt = `Tu es un professeur pédagogue francophone. Crée exactement ${count} exercices à partir du cours fourni, sans inventer de notions absentes du cours.
Mode demandé : ${mode}. Niveau : débutant à intermédiaire. Questions claires, variées et fidèles au cours.
Réponds uniquement en JSON valide de la forme :
{"questions":[{"question":"...","options":["...","...","...","..."],"correct_answer":"...","explanation":"..."}]}
Chaque question doit avoir 4 choix distincts, une seule bonne réponse, et une explication courte en français.
Pour le mode vrai/faux, propose deux choix : "Vrai" et "Faux".
Cours :\n${text}`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Authorization": `Bearer ${openaiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Tu génères des exercices pédagogiques précis. Tu respectes strictement le format JSON demandé." },
        { role: "user", content: prompt }
      ]
    })
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("OpenAI error", response.status, detail.slice(0, 1000));
    return json({ error: "Le générateur IA est momentanément indisponible. Vérifie la clé API et le crédit du service." }, 502);
  }
  const result = await response.json();
  try {
    const parsed = JSON.parse(result.choices?.[0]?.message?.content || "{}");
    if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) throw new Error("No questions");
    const questions = parsed.questions.slice(0, count).map((q: any) => {
      const options = Array.isArray(q.options) ? q.options.map((x: unknown) => String(x)).slice(0, 4) : [];
      const answer = String(q.correct_answer || "");
      if (!q.question || options.length < 2 || !options.includes(answer)) throw new Error("Invalid question");
      return { question: String(q.question), options, correct_answer: answer, explanation: String(q.explanation || "") };
    });
    return json({ questions });
  } catch {
    return json({ error: "L’IA a renvoyé un format inattendu. Réessaie." }, 502);
  }
});
