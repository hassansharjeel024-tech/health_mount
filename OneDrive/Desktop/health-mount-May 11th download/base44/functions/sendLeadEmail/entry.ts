import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { name, hospital_name, email, number_of_beds, source } = await req.json();

    const sourceLabel = source === "strategy_call"
      ? "Book a Strategy Call"
      : source === "roi_model"
      ? "Get Your ROI Model"
      : "Sticky CTA";

    await base44.asServiceRole.integrations.Core.SendEmail({
      to: "sam@healthmount.com",
      subject: `New Lead: ${sourceLabel} — ${name}`,
      body: `New submission from the Health Mount landing page.\n\nSource: ${sourceLabel}\nName: ${name}\nHospital: ${hospital_name}\nEmail: ${email}\nNumber of Beds: ${number_of_beds || "Not provided"}`,
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});