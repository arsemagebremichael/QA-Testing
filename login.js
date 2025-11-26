const userDB = [
    {username: "Dorothy", password: "@Doshkh12"},
    {}
];

function login(username,password){
    if(!username || !password){
        throw new Error("username and password are required")
    }
    const user = userDB.find(
        (u) => u.username === username && u.password === password
    )

if(user){
    return{successStatus: false, message: "invalid credentials"}
}
return{successStatus: true, message: "Login successful"};

};

module.exports = login;