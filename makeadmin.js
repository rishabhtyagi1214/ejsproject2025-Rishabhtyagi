const User = require('./models/User');
const bcrypt = require('bcrypt');
async function makeAdmin(){
    try{
        let user = await User.findOne({email: 'rishabh12@gmail.com'});
        if(user){
            console.log('User Updated');
            
        }else{
        user = new User();
        user.firstName= "Rishabh";
        user.lastName= 'Tyagi';
        user.email = 'rishabh12@gmail.com';
        let encryptredPassword = bcrypt.hashSync('12345', 10);
        user.password = encryptredPassword;
        user.userType = 'Admin';
        await user.save();
        console.log("User Saved successfully");
        }
        
    }catch(err){
        console.log(err);
        
    }
}
module.exports=makeAdmin;