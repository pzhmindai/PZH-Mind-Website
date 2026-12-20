export default async function(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const fileUrl = typeof body?.file_url === "string" ? body.file_url : null;
    if (!fileUrl || !fileUrl.startsWith("https://")) {
      return Response.json({ error: "file_url required" }, { status: 400 });
    }

    const { createClientFromRequest } = await import("npm:@base44/sdk@0.8.52");
    const base44 = createClientFromRequest(req);

    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt:
        "You are a precise color-sampling tool. Look at this single logo image (1024x1024, logo of 'PZH Mind' studio). " +
        "Carefully determine the EXACT colors, do not guess from associations: " +
        "(1) the main glowing accent color of the logo as hex, (2) any second accent color as hex (or empty string if none), " +
        "(3) the color of the letterform/symbol itself as hex, (4) the background color at the image corners as hex, " +
        "(5) is the background dark or light. Two prior assessments disagreed whether the accent is lime green (BFFF00) or cyan (00F2FF) — measure carefully which one (or neither) it actually is. " +
        "Return hex values WITHOUT the # prefix, uppercase.",
      file_urls: [fileUrl],
      response_json_schema: {
        type: "object",
        properties: {
          accent_hex: { type: "string" },
          accent_hex_2: { type: "string" },
          letter_hex: { type: "string" },
          background_hex: { type: "string" },
          background_tone: { type: "string" }
        },
        required: ["accent_hex", "accent_hex_2", "letter_hex", "background_hex", "background_tone"]
      }
    });

    return Response.json({ result });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}