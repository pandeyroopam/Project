import mongoose, {Schema} from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const userSchema = new Schema(
    {
     username:{
        type:String,
        required:true,
        minlength:3,
        maxlength:50
     },
     email:{
        type:String,
        required:true,
        unique: true
     },
     password:{
        type:String,
        required:true
     },
     refreshToken: String
    },
    {
        timestamps: true
    }
)

userSchema.pre('save', async function(next){
    if(!this.isModified("password")) return next();
   this.password = await bcrypt.hash(this.password, 10);
   // return next();
})

userSchema.methods.comparePassword = async function(password){
   return await bcrypt.compare(password, this.password);
}

userSchema.methods.generateAccessToken= function(){
        return  jwt.sign({ id: this._id}, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1m' });
} 

userSchema.methods.generateRefreshToken= function(){
        return  jwt.sign({ id: this._id}, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '1h' });
} 

export const User = mongoose.model("User", userSchema);