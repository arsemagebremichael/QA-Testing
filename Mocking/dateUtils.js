function getFormattedDate(date){
    console.log("before the transformation:", date);
    const formattedDate = date.toLocaleDateString("en-US");
    console.log("After transformation:", formattedDate);
    return formattedDate;
    
}
// getFormattedDate(new Date());

module.exports={getFormattedDate};