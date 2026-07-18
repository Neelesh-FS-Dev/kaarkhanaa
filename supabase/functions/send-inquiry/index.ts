// Deno Edge Function to send email alert via Resend when a new enquiry is submitted
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY")
const STUDIO_EMAIL = Deno.env.get("STUDIO_EMAIL") || "studio@kaarkhanaa.com"

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST",
        "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
      },
    })
  }

  try {
    if (!RESEND_API_KEY) {
      throw new Error("Missing RESEND_API_KEY environment variable")
    }

    const payload = await req.json()
    console.log("Received payload:", payload)

    // Check if request comes from a Supabase webhook trigger
    // Supabase webhook payload structure: { type: 'INSERT', table: 'contact_submissions', record: { ... } }
    const record = payload.type === "INSERT" ? payload.record : payload

    const { name, email, phone, location, service, budget, message } = record

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "Missing required fields in payload" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    // Compose email HTML
    const emailHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #1e293b; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">New Consultation Request</h2>
        <p style="color: #475569; font-size: 16px;">You have received a new enquiry from the Kaarkhanaa website contact form:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 140px;">Name:</td>
            <td style="padding: 8px 0; color: #1e293b;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email:</td>
            <td style="padding: 8px 0; color: #1e293b;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Phone:</td>
            <td style="padding: 8px 0; color: #1e293b;"><a href="tel:${phone}">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Location:</td>
            <td style="padding: 8px 0; color: #1e293b;">${location || "Not specified"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Service:</td>
            <td style="padding: 8px 0; color: #1e293b;">${service || "Not specified"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Approx. Budget:</td>
            <td style="padding: 8px 0; color: #1e293b;">${budget || "Not specified"}</td>
          </tr>
        </table>
        
        <div style="margin-top: 24px; padding: 16px; background-color: #f8fafc; border-radius: 6px; border-left: 4px solid #b45309;">
          <h4 style="margin: 0 0 8px 0; color: #1e293b;">Message / Project Brief:</h4>
          <p style="margin: 0; color: #334155; line-height: 1.5; white-space: pre-wrap;">${message}</p>
        </div>
        
        <p style="margin-top: 30px; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; text-align: center;">
          Sent automatically from Kaarkhanaa Supabase Edge Functions.
        </p>
      </div>
    `

    // Call Resend API to send the email
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Kaarkhanaa Website <onboarding@resend.dev>", // Replace with your verified Resend domain in prod
        to: STUDIO_EMAIL,
        subject: `New Consultation Enquiry from ${name}`,
        html: emailHtml,
        reply_to: email,
      }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      throw new Error(`Resend API returned status ${res.status}: ${errorText}`)
    }

    const resData = await res.json()
    console.log("Email sent successfully:", resData)

    return new Response(JSON.stringify({ success: true, message: "Email sent successfully", data: resData }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    })
  } catch (error) {
    console.error("Error in Edge Function:", error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    })
  }
})
