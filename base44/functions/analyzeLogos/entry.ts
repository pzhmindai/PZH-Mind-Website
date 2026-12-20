const DEFAULT_IDS = [
  "1YjYf6nhes2rO1ck-sLpodn9noIIWakgO",
  "1gqbN_sgY5ZecNIaiWUIFQFpWE1CAOd2I",
  "1fnCTRLti16ggusKBnibuuijwfxb7d7T_",
  "1QET-Gt4euq5oubJj-ra21BLwKzuITQ3P",
  "1kalBJv8tnLI9Fp27nTikdqU-BT_Yli7O",
  "12eXYcr0Wb4qYgoOF_lfBLt3hA_GRT-cY",
  "17NfZrP93DhBK2OpbJHPE2v4aSheiV_oK",
  "1YkKUzo7uYbFS1WapNmIffqfdgBdOKfRb",
  "1WjSgS67wmUPWA6pCYJZM64TiLYWxiVla",
  "1bqhmG4pGQ6kJE6VFPXUkCVE2Gs7074KS",
  "1Ex2ouq0DLQmEWjUTVhbHfMFarLuMoaLO",
  "13JwW41bf-IAZe-DZ0pmb-3xYEX-5Gg3S",
  "16D0RWyOQZYH3ZCLWDU-8_yiFlKn7e8O8",
  "1LC-TmosLZa67W4U4xZohOWmGiSnJdVzR",
  "1cDLWR8TCc9L5Cax7lKbMedvaKQGmUg4M",
  "1hYITXA4X_HzYujnd7A6_dH2Vn5lhtTbz",
  "14vorWno8pmK2QjVZpMcdqkMFIC52Wvxv",
  "1ZmP6dbPrEk1ZDOBNAadSDq1qumqRGNIO",
  "10oQ0nPHSIW-B7RJeUgjQbG30u6QnxG24",
  "1BHt6VWA-Ogy05l35RGrHYgbhAL1-JMoe"
];

export default async function(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const ids = Array.isArray(body?.candidate_ids) && body.candidate_ids.length > 0 ? body.candidate_ids : DEFAULT_IDS;
    const candidates = ids.map((id, i) => ({
      index: i + 1,
      url: `https://drive.usercontent.google.com/download?id=${id}&export=download`
    }));

    const { createClientFromRequest } = await import("npm:@base44/sdk@0.8.52");
    const base44 = createClientFromRequest(req);

    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt:
        "You are looking at " + candidates.length +
        " images (numbered 1 to " + candidates.length + " in the order given) that are candidates for the LOGO of 'PZH Mind', a smart digital studio offering websites, business automation and AI solutions. The site has a very dark 'obsidian' theme, Persian RTL text. " +
        "For EACH image describe in one short sentence what it shows, classify it (logo/wordmark, illustration, screenshot, photo, other), note if it has a dark or light background, and score 0-10 for suitability as the studio logo. " +
        "Then pick the single best candidate (winner_index) suitable to appear small in a site header and larger in the hero section, and explain briefly why. " +
        "Also state whether the winner's background is transparent, dark or light, so we know how to place it on the dark site. " +
        "CRITICAL: for the winner, extract its full color palette as hex codes. This dark-themed studio site will adopt the logo's palette completely. Return in winner_palette: each significant color of the logo with its role (e.g. 'primary_accent', 'secondary_accent', 'background_dark', 'neutral_light', 'text'). In theme_suggestion return for a DARK site theme derived from the logo: primary (the main accent hex), chart_1..chart_5 (accent shades derived from the palette), and background/card/border/muted as very dark hex tones derived from the logo's dark colors (or near-black neutral if the logo background is light). Return all hex values WITHOUT the # prefix, uppercase.",
      file_urls: candidates.map((c) => c.url),
      response_json_schema: {
        type: "object",
        properties: {
          candidates: {
            type: "array",
            items: {
              type: "object",
              properties: {
                index: { type: "number" },
                description: { type: "string" },
                kind: { type: "string" },
                dark_background: { type: "boolean" },
                score: { type: "number" }
              },
              required: ["index", "description", "kind", "score"]
            }
          },
          winner_index: { type: "number" },
          winner_reason: { type: "string" },
          winner_background: { type: "string" },
          winner_palette: {
            type: "array",
            items: {
              type: "object",
              properties: {
                hex: { type: "string" },
                role: { type: "string" }
              },
              required: ["hex", "role"]
            }
          },
          theme_suggestion: {
            type: "object",
            properties: {
              primary: { type: "string" },
              chart_1: { type: "string" },
              chart_2: { type: "string" },
              chart_3: { type: "string" },
              chart_4: { type: "string" },
              chart_5: { type: "string" },
              background: { type: "string" },
              card: { type: "string" },
              border: { type: "string" },
              muted: { type: "string" }
            },
            required: ["primary", "chart_1", "chart_2", "chart_3", "chart_4", "chart_5", "background", "card", "border", "muted"]
          }
        },
        required: ["candidates", "winner_index", "winner_reason", "winner_background", "winner_palette", "theme_suggestion"]
      }
    });

    const winner = candidates[result.winner_index - 1];
    if (!winner) {
      return Response.json({ error: "winner_index out of range" }, { status: 500 });
    }
    return Response.json({
      winner_index: result.winner_index,
      winner_url: winner.url,
      winner_reason: result.winner_reason,
      winner_background: result.winner_background,
      winner_palette: result.winner_palette,
      theme_suggestion: result.theme_suggestion
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}