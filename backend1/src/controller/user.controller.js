import {User} from '../model/user.model.js'

const registerUser = async(req, res)=>{
    try {

        //  console.log("Request body:", req.body);
        const {username, email, password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
        message: "All fields are required"
      });
    }

    // condition to check if user already exist or not
    const userExist = await User.findOne({email});

    if(userExist){
       return res.status(400).json({message: "User already exist"}); 
    }

    const user = await User.create({
        username,
        email,
        password
        });

    // response
    return res.status(201).json({
        id: user._id,
        username: user.username,
        email: user.email.toLowerCase(),
     })
        
    } catch (error) {
        console.log("Error Message", error.message);
        return res.status(500).json({
      message: "Internal server error"
    });
    }
}

const loginUser = async(req, res) => {
   
    try {
         const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({message: "all fields are required"});
    }

    const user = await User.findOne({email});
//   checking if user exist or not
    if(!user){
        return res.status(409).json({message: "user does not exist"});
    }

    const isMatch = await user.comparePassword(password);
    
    if(!isMatch){
      return  res.send(400).json({message: "Incorrect details"});
    }

    return res.status(200).json({message: "User LogedIn",
        user:{
            id: user._id,
            name: user.username,
            email:user.email
        }
    })
        
    } catch (error) {
        return res.status(500).json({message: "internal server error", error})
    }

   
}

const logoutUser = async(req, res) =>{
    try {
        const {email} = req.body;

    const user = await User.findOne({email});

    if(!user){
        return res.status(404).json({message: "user does not found"});
    }

    return res.status(200).json({message: "user logged-out successfully "});
        
    } catch (error) {
        return res.status(500).json({message: "internal server error", error})
    }
    
}

export{
    registerUser,
    loginUser,
    logoutUser
};