import { getDb } from "../../../db";
import { inquiries } from "../../../db/schema";
import { services, volumes, budgets } from "../../../src/data/studio";

export async function POST(req: Request) {
  if (req.headers.get("origin") && req.headers.get("origin") !== new URL(req.url).origin) return Response.json({error:"Please submit from the portfolio website."},{status:403});
  const raw = await req.text();
  if (raw.length > 12000) return Response.json({error:"Please shorten your project details."},{status:413});
  let data;
  try { data=JSON.parse(raw); } catch { return Response.json({error:"Invalid inquiry."},{status:400}); }
  const fields=["name","email","company","website","service","volume","budget","details"] as const;
  if (!data || fields.some(k=>typeof data[k]!=="string")) return Response.json({error:"Please check the form fields."},{status:400});
  const [name,email,company,website,service,volume,budget,details]=fields.map(k=>data[k].trim());
  if (!name || name.length>120 || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || company.length>180 || website.length>500 || (website && !/^https?:\/\//i.test(website)) || !services.some(s=>s.enabled&&s.name===service) || !volumes.includes(volume) || !budgets.includes(budget) || !details || details.length>4000) return Response.json({error:"Please check your contact details and project brief."},{status:422});
  try {
    await getDb().insert(inquiries).values({id:crypto.randomUUID(),receivedAt:Date.now(),name,email,company,website,service,volume,budget,details});
    return Response.json({received:true},{status:201});
  } catch { return Response.json({error:"Your inquiry could not be saved. Please try again in a moment."},{status:503}); }
}
