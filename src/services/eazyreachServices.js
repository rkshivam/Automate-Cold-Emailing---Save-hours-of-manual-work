
async function verifyEmails(leadlist) {

    console.log("STEP 3 -> Verify and resolve Decision makers emails....");

    if(!leadlist || leadlist.length === 0){
        console.log("No leads passed");
        return [];
    }

    for(let lead of leadlist){
        if(!lead.email){
            console.log(`Email missing for ${lead.name}`)

            // prospeo work to verify the breaked email using linkedin URL 
            lead.email = "mr.shivamtripathi555@gmail.com"; 
            lead.source = "Eazyreach Fallback (Self Testing email)";

        }else{
            console.log(`${lead.name} already has a verified email from Prospeo`);
            lead.source = "Prospeo Direct"
        }
    }
    return leadlist;
}
module.exports = verifyEmails;