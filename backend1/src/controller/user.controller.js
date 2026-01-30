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
      return  res.status(400).json({message: "Incorrect details"});
    }
     
    // jwt login
    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();

    // saving refresh token with current user
    await User.findByIdAndUpdate(
        user._id,
        {refreshToken},
        {new: true}
    )

    res.cookie("jwt", refreshToken, {httpOnly: true, maxAge:24 *60 *60* 1000});


    return res.status(200).json({message: "User LogedIn",
       accessToken
    })
        
    } catch (error) {
        return res.status(500).json({message: "internal server error", error})
    }

   
}

const logoutUser = async(req, res) =>{
    try {
        const cookies = req.cookie;
        if(!cookies?.jwt) return res.status(204).json({message: "No user or content found"});

    const refreshToken = cookies.jwt;
    const user = await User.findOne({refreshToken});

    if(user){
        user.refreshToken = "";
        await user.save();
    }
      
    res.clearCookie("jwt",{
        httpOnly: true,
        secure: true
    });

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