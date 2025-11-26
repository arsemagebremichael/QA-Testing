
const dateUtil= require("./dateUtils");

function generateWelcomeMessage(username,date){
    const formattedDate=dateUtil.getFormattedDate(date);
    return `Hello ${username}, today is ${formattedDate}`;

}
module.exports = {generateWelcomeMessage};