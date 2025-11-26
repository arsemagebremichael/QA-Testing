const login = require('./login')

test('should allow login with correct password and username',()=>{
    // Arrange
    const correctPassword = "@Doshkh12"
    const correctUsername = "Dorothy"
    // Act
    const result =login(correctPassword,correctUsername);
    const successMessage="Login successful"
// Assert
    expect (result.successStatus).toBe(true)
    expect(result)
})