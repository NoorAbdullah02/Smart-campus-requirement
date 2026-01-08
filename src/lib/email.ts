export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
        console.log('Skipping email sending (No API Key provided)');
        console.log(`To: ${to}, Subject: ${subject}`);
        return { success: false, error: 'No API Key' };
    }

    try {
        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'accept': 'application/json',
                'api-key': apiKey,
                'content-type': 'application/json',
            },
            body: JSON.stringify({
                sender: { name: 'Smart Campus', email: 'no-reply@smartcampus.com' },
                to: [{ email: to }],
                subject,
                htmlContent: html,
            }),
        });

        if (!response.ok) {
            const text = await response.text();
            console.error('Brevo Error:', text);
            return { success: false, error: text };
        }

        return { success: true };
    } catch (err) {
        console.error('Email send failed:', err);
        return { success: false, error: 'Network error' };
    }
}
