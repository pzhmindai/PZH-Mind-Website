export default async function (req) {
  try {
    const body = await req.json().catch(() => ({}));
    const ids = Array.isArray(body?.candidate_ids) ? body.candidate_ids : [];
    if (ids.length === 0) {
      return Response.json({ error: "candidate_ids required" }, { status: 400 });
    }
    const images = ids.map((id, i) => ({
      index: i + 1,
      url: String(id).startsWith("http")
        ? String(id)
        : `https://drive.usercontent.google.com/download?id=${id}&export=download`
    }));

    const { createClientFromRequest } = await import("npm:@base44/sdk@0.8.52");
    const base44 = createClientFromRequest(req);

    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt:
        "You are given " + images.length + " images (numbered 1 to " + images.length + " in order) for 'PZH Mind', a smart digital studio site (dark obsidian theme, Persian RTL). " +
        "For EACH image, classify it (site_layout_mockup_desktop, site_layout_mockup_mobile, logo, other) and then describe in EXTREME detail: " +
        "if it is a site layout: describe every visible section top to bottom (header contents, hero, cards, grids, footers), exact text visible (Persian included, quote it), colors used (hex estimates), arrangement, spacing, and any copyright/design-credit line at the bottom. " +
        "If it is a logo: describe it and its exact colors. " +
        "Be exhaustive and literal — this description will be used to rebuild the layout in code.",
      file_urls: images.map((c) => c.url),
      response_json_schema: {
        type: "object",
        properties: {
          images: {
            type: "array",
            items: {
              type: "object",
              properties: {
                index: { type: "number" },
                kind: { type: "string" },
                description: { type: "string" }
              },
              required: ["index", "kind", "description"]
            }
          }
        },
        required: ["images"]
      }
    });

    return Response.json({ images: result.images });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}