import mongoose, {Schema} from 'mongoose';
import bcrypt from 'bcrypt';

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
     }
    },
    {
        timestamps: true
    }
)

userSchema.pre('save', async function(next){
    if(!this.isModified("password")) return next();
   this.password = await bcrypt.hash(this.password, 10);
   return next();
})

userSchema.methods.comparePassword = async function(password){
   return await bcrypt.compare(this.password, password);
}

export const User = mongoose.model("User", userSchema);