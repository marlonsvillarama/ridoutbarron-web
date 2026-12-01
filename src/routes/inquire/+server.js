// @ts-nocheck
import { json } from "@sveltejs/kit";
import { Resend } from "resend";
import { RESEND_API_KEY } from '$env/static/private';
import { getSituation } from '#lib/situations.js';
import { getPost } from '#lib/posts.js';

const resend = new Resend(RESEND_API_KEY);

const FIRM_ADDRESS = 'info@ridoutbarron.com';
const SITE = 'https://ridoutbarron.com';

const FOR = { me: 'Themselves', family: 'Someone in their family', business: 'Their business' };

/*
 * The visitor's context (their situation, the article they read, who it's for). Optional,
 * and anything that doesn't name a real situation or article is dropped rather than
 * rejected, so a stale link never blocks a message. Every inquiry goes to the firm's one
 * shared inbox; it is never addressed to a particular lawyer.
 */
const readContext = (data) => ({
    situation: typeof data.situation === 'string' ? getSituation(data.situation) : undefined,
    post: typeof data.from === 'string' ? getPost(data.from) : undefined,
    forWho: FOR[data.for]
});

const CATEGORIES = {
    litigation: 'Civil Litigation',
    corporate: 'Corporate & Commercial',
    'real-estate': 'Real Estate',
    wills: 'Wills & Estates',
    other: 'Not sure / something else'
};

const escapeHtml = (value = '') => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (data) => {
    const problems = [];
    if (!data.first_name?.trim()) problems.push('first_name');
    if (!data.last_name?.trim()) problems.push('last_name');
    if (!EMAIL_PATTERN.test(data.email?.trim() ?? '')) problems.push('email');
    if (data.category && !CATEGORIES[data.category]) problems.push('category');
    if (!data.message?.trim()) problems.push('message');
    return problems;
};

const buildFirmEmail = (data, ctx) => {
    const rows = [
        ['Name', `${data.first_name} ${data.last_name}`],
        ['Email', data.email],
        ['Phone', data.phone || 'Not provided'],
        ['Deadline', data.urgent ? 'YES: has a court date or filing deadline' : 'Not indicated'],
        ['Area', CATEGORIES[data.category] ?? 'Not specified'],
        ctx.situation && ['Situation', `"${ctx.situation.question}"`],
        ctx.forWho && ['For', ctx.forWho]
    ].filter(Boolean);
    const readRow = ctx.post
        ? `<tr><td><strong>Read before writing</strong></td><td><a href="${SITE}${escapeHtml(ctx.post.link)}">${escapeHtml(ctx.post.title)}</a></td></tr>`
        : '';
    return `
    <p>A new inquiry arrived through ridoutbarron.com.</p>
    <table cellpadding="4">
        ${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join('')}
        ${readRow}
    </table>
    <p><strong>Message</strong></p>
    <p style="white-space: pre-wrap">${escapeHtml(data.message)}</p>
    `;
};

const buildAutoReply = (data) => `
    <p>Dear ${escapeHtml(data.first_name)},</p>
    <p>Thank you for contacting Ridout Barron${data.category && data.category !== 'other' ? ` about ${escapeHtml(CATEGORIES[data.category])}` : ''}.
    A member of our team will review your message and be in touch shortly.</p>
    <p>Your first meeting with a lawyer is free if you don't go on to retain us, and we'll explain any costs before you're asked to go ahead.</p>
    <p>If your matter is urgent, please call us at +1-403-278-3730, Monday to Friday, 9:00 am to 5:00 pm.</p>
    <p>Sincerely yours,</p>
    <strong>Peter W.K. Ridout</strong><br/>
    <span>Partner, Ridout Barron</span>
`;

export async function POST({ request }) {
    let requestData;
    try {
        requestData = await request.json();
    }
    catch {
        return json({ ok: false, error: 'invalid-body' }, { status: 400 });
    }

    const problems = validate(requestData);
    if (problems.length) {
        return json({ ok: false, error: 'invalid-fields', fields: problems }, { status: 422 });
    }

    const ctx = readContext(requestData);
    const area = CATEGORIES[requestData.category] ?? 'General';

    try {
        // The firm's copy is the one that matters; send it first.
        const { error } = await resend.emails.send({
            from: FIRM_ADDRESS,
            to: [FIRM_ADDRESS],
            replyTo: [requestData.email.trim()],
            subject: `${requestData.urgent ? '[DEADLINE] ' : ''}Web inquiry: ${area} from ${requestData.first_name} ${requestData.last_name}`,
            html: buildFirmEmail(requestData, ctx)
        });

        if (error) {
            return json({ ok: false, error: 'send-failed' }, { status: 502 });
        }

        // The auto-reply is a courtesy; its failure does not fail the inquiry.
        const { error: replyError } = await resend.emails.send({
            from: FIRM_ADDRESS,
            to: [requestData.email.trim()],
            replyTo: [FIRM_ADDRESS],
            subject: 'Ridout Barron: we received your message',
            html: buildAutoReply(requestData)
        });

        return json({ ok: true, autoReply: !replyError }, { status: 201 });
    }
    catch {
        return json({ ok: false, error: 'send-failed' }, { status: 502 });
    }
}
