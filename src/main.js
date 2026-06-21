require('dotenv').config();

const Similarcompanies = require("./services/oceanServices");
const Decisionmakers = require("./services/prospeoServices");
const verifyEmails = require("./services/eazyreachServices");
const sendEmails = require("./services/brevoServices");

async function startcoldEmailing() {
    try{
        const targetinput = "amazon.com";
        console.log("Starting cold-outreach automated pipeline....")

        const Companies = await Similarcompanies(targetinput);

        const lead = await Decisionmakers(Companies);

        const verifiedlead = await verifyEmails(lead);

        await sendEmails(verifiedlead);

        console.log("Task completed successfully! COLD AUTOMATION ACHIVEIED")
    }
    catch(error){
        console.log("Pipeline failure",error.message);
    }
}

  startcoldEmailing();


