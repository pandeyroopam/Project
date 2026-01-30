import jwt from "jsonwebtoken";
import { User } from "../model/user.model.js";

const handleRefreshToken = async (req, res) => {
  try{
   const cookies = req.cookies;
  if (!cookies?.jwt) return res.sendStatus(401);
  console.log(cookies.jwt);
  const refreshToken = cookies.jwt;
  const foundUser = await User.findOne({refreshToken});  
  if (!foundUser) return res.sendStatus(403);
  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, async (err, decoded) => {
  if (err || !foundUser._id.equals(decoded.id)) return res.sendStatus(403);
      const accessToken = await foundUser.generateAccessToken();
    res.json({accessToken});
  });
  }catch(err){
    res.status(500).json({message:'Server error', err})
    console.log();
    
  }
  
};

export{
    handleRefreshToken
}
