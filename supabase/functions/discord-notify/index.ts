const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const DISCORD_WEBHOOK_URL = Deno.env.get("DISCORD_WEBHOOK_URL");
const DISCORD_DISCOUNTS_WEBHOOK_URL = Deno.env.get("DISCORD_DISCOUNTS_WEBHOOK_URL");

interface CertificatePayload {
  id: string;
  certificate_type: string;
  file_name: string;
  file_path: string;
  status: string;
  phase_type: string;
  capital_allocation: number | null;
  payout_amount: number | null;
  challenge_account_spend: number | null;
  description: string | null;
  uploaded_at: string;
  image_url: string | null;
}

interface DiscountPayload {
  id: string;
  partner_name: string;
  logo_url: string | null;
  affiliate_link: string;
  promo_code: string;
  created_at: string;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function getStatusEmoji(status: string): string {
  switch (status) {
    case "active": return "✅";
    case "lost": return "❌";
    case "withdrawn": return "🔄";
    case "under_process": return "⏳";
    default: return "📄";
  }
}

function buildDiscordMessage(cert: CertificatePayload) {
  const emoji = getStatusEmoji(cert.status);
  const phaseLabel = cert.phase_type === "challenge" ? "Challenge" : "Funded";
  const typeLabel = cert.certificate_type.charAt(0).toUpperCase() + cert.certificate_type.slice(1);
  const statusLabel = cert.status === "under_process" ? "Under Process" : cert.status.charAt(0).toUpperCase() + cert.status.slice(1);

  const cleanName = cert.file_name
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (l: string) => l.toUpperCase());

  const fields: Array<{ name: string; value: string; inline: boolean }> = [
    { name: "Type", value: typeLabel, inline: true },
    { name: "Phase", value: phaseLabel, inline: true },
    { name: "Status", value: `${emoji} ${statusLabel}`, inline: true },
  ];

  if (cert.capital_allocation) {
    fields.push({ name: "Capital", value: formatCurrency(cert.capital_allocation), inline: true });
  }
  if (cert.payout_amount) {
    fields.push({ name: "Payout", value: formatCurrency(cert.payout_amount), inline: true });
  }
  if (cert.challenge_account_spend) {
    fields.push({ name: "Challenge Spend", value: formatCurrency(cert.challenge_account_spend), inline: true });
  }

  const imageUrl = cert.image_url || 
    (cert.file_path ? `https://onfotpisnbedjftazrmi.supabase.co/storage/v1/object/public/certificates/${cert.file_path}` : null);

  const statusBar = cert.status === "active" ? "🟢🟢🟢🟢🟢" : cert.status === "lost" ? "🔴🔴🔴🔴🔴" : cert.status === "under_process" ? "🟡🟡🟡🟡🟡" : "⚪⚪⚪⚪⚪";

  return {
    content: `@everyone\n\n🏆 **Prop Challenge Update** — ${cleanName}\n${statusBar}`,
    embeds: [
      {
        title: `🏆 ${cleanName}`,
        description: `${cert.description || `A new ${typeLabel.toLowerCase()} certificate has been logged.`}\n\n━━━━━━━━━━━━━━━━━━━━`,
        color: cert.status === "active" ? 0x22c55e : cert.status === "lost" ? 0xef4444 : cert.status === "under_process" ? 0xf59e0b : 0x3b82f6,
        fields,
        ...(imageUrl ? { image: { url: imageUrl } } : {}),
        footer: { text: "truenorthtradr • Prop Challenge Tracker", icon_url: `https://truenorthtradr.lovable.app/__l5e/assets-v1/34e479a3-4da0-4693-a140-2b399ce9c434/tnt-favicon.jpeg?v=${Date.now()}` },
        timestamp: cert.uploaded_at,
        url: "https://truenorthtradr.com/more-achievements",
        thumbnail: { url: `https://truenorthtradr.lovable.app/__l5e/assets-v1/34e479a3-4da0-4693-a140-2b399ce9c434/tnt-favicon.jpeg?v=${Date.now()}` },
      },
    ],
  };
}

function buildDiscountMessage(discount: DiscountPayload) {
  return {
    content: `@everyone\n\n🎁 **New Exclusive Partner Deal Just Dropped!** 🎁\n💰💰💰💰💰`,
    embeds: [
      {
        title: `🎁 ${discount.partner_name} — Exclusive Deal`,
        description: `We've partnered with **${discount.partner_name}** to bring you an exclusive discount!\n\nUse the code below and start saving today.\n\n━━━━━━━━━━━━━━━━━━━━`,
        color: 0x8b5cf6,
        fields: [
          { name: "🏷️ Promo Code", value: `**\`${discount.promo_code}\`**`, inline: true },
          { name: "💸 Discount", value: "Exclusive Partner Rate", inline: true },
          { name: "🔗 Claim Now", value: `**[👉 Click Here to Claim](${discount.affiliate_link})**`, inline: false },
        ],
        ...(discount.logo_url ? { thumbnail: { url: discount.logo_url }, image: { url: discount.logo_url } } : {}),
        footer: { text: "truenorthtradr • Exclusive Partner Discounts", icon_url: "https://truenorthtradr.lovable.app/__l5e/assets-v1/34e479a3-4da0-4693-a140-2b399ce9c434/tnt-favicon.jpeg" },
        timestamp: discount.created_at,
        url: discount.affiliate_link,
      },
    ],
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const payload = await req.json();

    let discordBody: Record<string, unknown>;
    let webhookUrl: string;

    if (payload.discount_record) {
      // Discount insert trigger
      if (!DISCORD_DISCOUNTS_WEBHOOK_URL) {
        throw new Error("DISCORD_DISCOUNTS_WEBHOOK_URL is not configured");
      }
      webhookUrl = DISCORD_DISCOUNTS_WEBHOOK_URL;
      discordBody = buildDiscountMessage(payload.discount_record);
    } else if (payload.direct_message) {
      // Direct share from review card
      if (!DISCORD_WEBHOOK_URL) {
        throw new Error("DISCORD_WEBHOOK_URL is not configured");
      }
      webhookUrl = DISCORD_WEBHOOK_URL;
      discordBody = {
        content: payload.content,
        embeds: payload.embed ? [payload.embed] : undefined,
      };
    } else {
      // Certificate insert trigger
      if (!DISCORD_WEBHOOK_URL) {
        throw new Error("DISCORD_WEBHOOK_URL is not configured");
      }
      webhookUrl = DISCORD_WEBHOOK_URL;
      const cert: CertificatePayload = payload.record || payload;
      discordBody = buildDiscordMessage(cert);
    }

    const discordRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(discordBody),
    });

    if (!discordRes.ok) {
      const errText = await discordRes.text();
      console.error("Discord API error:", errText);
      return new Response(JSON.stringify({ error: "Discord API error", details: errText }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
