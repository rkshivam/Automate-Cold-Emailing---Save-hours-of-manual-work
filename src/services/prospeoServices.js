const axios = require("axios");

async function  Decisionmakers(domainlist) {

    console.log(" STEP 2 -> Finding decision makers...");
    const apiKey = process.env.PROSPEO_API_KEY;
    let allLeads = [];

    for(let domain of domainlist){
        try{

            const apiUrl = 'https://api.prospeo.io/v1/company-email-finder';
            const requestData = {
                company : domain
            };

            const config = {
                headers:{
                    'X-KEY': apiKey,
                    'Content-Type': 'application/json'
                }
            };

            const response = await axios.post(apiUrl,requestData,config);

            const emailList = response.data?.response?.email_list;

            if(emailList){
                const topTwoLeads = emailList.slice(0,2);

                for(let lead of topTwoLeads){
                    allLeads.push({
                        name: `Lead from ${domain.split('.')[0]}`, // lead.name || "Decision Maker",
                        role: "Director", // lead.title || "Executive",
                        company: domain,
                        email: null, //lead.email,
                        linkedinUrl: `https://linkedin.com/in/dummy-profile` // lead.linkedin || 
                    });
                }
            }
        }
        catch(error) {
            console.log(`Prospeo API Error for ${domain}: ${error.message}`);
            allLeads.push({
                name: `Manager at ${domain.split('.')[0]}`,
                role: "Director",
                company: domain,
                email: null,  // set email null bceause prospeo api is not working and this help me to mock pipeline workflow on my personal emaiID bceause of this eazyreach fire email on my personal email id
                linkedinUrl: `https://linkedin.com/in/dummy-${domain.split('.')[0]}`
            });
        }
    }
    return allLeads;
}

module.exports = Decisionmakers;