function isValidAge(age){
    return age>= 18 && age<= 60;
}
console.log(isValidAge(17));
console.log(isValidAge(18));
console.log(isValidAge(19));
console.log(isValidAge(59));
console.log(isValidAge(60));
console.log(isValidAge(61));

// module.exports = (isValidAge,check_password);

function check_password(password){
const passlength = password.length >=8 && password.length<=16
const contain_letter = /[a-zA-Z]/.test(password);
const contain_number = /\d/.test(password);
const alpha_numeric = /[a-zA-Z0-9]/.test(password)
return passlength&&alpha_numeric&&contain_letter&&contain_number
}
console.log(check_password("password1234"));
module.exports = {isValidAge,check_password};
