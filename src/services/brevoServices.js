const axios = require("axios");

async function sendEmails(finalLeads) {
    console.log("STEP 4 -> Firing personalized emails via Brevo...")

    const apiKey = process.env.BREVO_API_KEY;
    const apiUrl = 'https://api.brevo.com/v3/smtp/email';

    if (!finalLeads || finalLeads.length === 0) {
        console.log("No leads available to send emails.");
        return;
    }

    for(let lead of finalLeads){
        try{
            const senderDetails = { 
                name: "Shivam Tripathi", 
                email: "mr.shivamtripathi222@gmail.com"  // This email should be same as registerd email id on brevo to prevent unauthorized error
            };
            const receiverDetails = [
                { email: lead.email, name: lead.name }
            ];
            const emailBody = `
                <p>Hi ${lead.name},</p>
                <p>I noticed your work as <b>${lead.role}</b> at <b>${lead.company}</b>.</p>
                <p>Would love to connect regarding our automated solutions.</p>
                <br>
                <p>Best Regards,<br>Shivant Tripathi</p>
            `;
            const requestData = {
                sender: senderDetails,
                to: receiverDetails,
                subject: `Opportunities at ${lead.company} - Quick Question`,
                htmlContent: emailBody
            };
            const config = {
                headers: { 
                    'api-key': apiKey,
                    'Content-Type': 'application/json'
                }
            };

            await axios.post(apiUrl, requestData, config);
            console.log(`Email successfully sent to: ${lead.email} (${lead.name})`);

        }
        catch(error){
            console.log(`Brevo failed for ${lead.email} `,error.message);
        }
    }
}
module.exports = sendEmails;
