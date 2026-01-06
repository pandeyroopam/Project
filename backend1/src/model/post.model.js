import mongoose, {Schema} from 'mongoose';

const postSchema = new Schema(
 {
    name:{
        type:String,
        required:true,
        minlength:3,
        maxlength:50
    },
    description:{
        type:String,
        required:true,
        maxlength:150
    },
    age:{
        type:Number,
        required:true,
        minlength:1,
        maxlength:100
    }
  },
 {
    timestamps: true
 }
)


export const Post = mongoose.model("Post", postSchema);