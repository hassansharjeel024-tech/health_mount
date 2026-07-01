import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const payload = await req.json();

        const message = payload.data;
        if (!message || message.sender_type !== 'visitor') {
            return Response.json({ skipped: true });
        }

        // Get conversation details for visitor name
        let visitorName = 'A visitor';
        let visitorEmail = '';
        try {
            const conversation = await base44.asServiceRole.entities.Conversation.get(message.conversation_id);
            if (conversation) {
                visitorName = conversation.visitor_name || 'A visitor';
                visitorEmail = conversation.visitor_email || '';
            }
        } catch (_) {}

        await base44.asServiceRole.integrations.Core.SendEmail({
            to: 'sam@healthmount.com',
            subject: `💬 New message from ${visitorName}`,
            body: `<p><strong>${visitorName}</strong>${visitorEmail ? ` (${visitorEmail})` : ''} sent you a message:</p>
<blockquote style="border-left: 3px solid #10B981; padding-left: 12px; color: #374151; margin: 12px 0;">
  ${message.content}
</blockquote>
<p><a href="https://${req.headers.get('host')}/chat-dashboard" style="background:#10B981;color:white;padding:8px 16px;border-radius:8px;text-decoration:none;font-weight:600;">Open Dashboard →</a></p>`
        });

        return Response.json({ success: true });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});