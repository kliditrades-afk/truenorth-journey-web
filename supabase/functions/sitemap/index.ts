import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/xml; charset=utf-8",
};

const SITE_URL = "https://truenorthtradr.com";

// Map pages to the DB tables whose updates affect them
const PAGE_TABLE_MAP: Record<string, string | null> = {
  "/": null, // homepage: use latest across all tables
  "/detailed-stats": null,
  "/more-achievements": "certificates",
  "/prop-experience": "prop_reviews",
  "/bad-prop-rules": "bad_prop_rules",
  "/discounts": "discounts",
  "/trading-platforms": null,
};

const PAGE_PRIORITY: Record<string, string> = {
  "/": "1.0",
  "/detailed-stats": "0.8",
  "/more-achievements": "0.7",
  "/prop-experience": "0.8",
  "/bad-prop-rules": "0.7",
  "/discounts": "0.9",
  "/trading-platforms": "0.6",
};

const PAGE_CHANGEFREQ: Record<string, string> = {
  "/": "weekly",
  "/detailed-stats": "monthly",
  "/more-achievements": "monthly",
  "/prop-experience": "monthly",
  "/bad-prop-rules": "monthly",
  "/discounts": "weekly",
  "/trading-platforms": "monthly",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch latest updated_at from each relevant table
    const tableQueries: Record<string, Promise<string>> = {};

    for (const table of ["bad_prop_rules", "certificates", "discounts", "prop_reviews"]) {
      tableQueries[table] = supabase
        .from(table)
        .select("updated_at")
        .order("updated_at", { ascending: false })
        .limit(1)
        .then(({ data }) => {
          if (data && data.length > 0) {
            return data[0].updated_at.split("T")[0];
          }
          return new Date().toISOString().split("T")[0];
        });
    }

    const tableLastMod: Record<string, string> = {};
    for (const [table, promise] of Object.entries(tableQueries)) {
      tableLastMod[table] = await promise;
    }

    // Get the global latest date for pages without a specific table
    const allDates = Object.values(tableLastMod);
    const globalLastMod = allDates.sort().reverse()[0] || new Date().toISOString().split("T")[0];

    // Build sitemap XML
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    for (const [path, table] of Object.entries(PAGE_TABLE_MAP)) {
      const lastmod = table ? tableLastMod[table] : globalLastMod;
      const loc = path === "/" ? SITE_URL + "/" : SITE_URL + path;

      xml += `  <url>\n`;
      xml += `    <loc>${loc}</loc>\n`;
      xml += `    <lastmod>${lastmod}</lastmod>\n`;
      xml += `    <changefreq>${PAGE_CHANGEFREQ[path]}</changefreq>\n`;
      xml += `    <priority>${PAGE_PRIORITY[path]}</priority>\n`;
      xml += `  </url>\n`;
    }

    xml += `</urlset>`;

    return new Response(xml, {
      status: 200,
      headers: corsHeaders,
    });
  } catch (error) {
    console.error("Sitemap generation error:", error);
    return new Response("Error generating sitemap", { status: 500 });
  }
});
