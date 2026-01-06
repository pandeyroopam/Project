import {Post} from '../model/post.model.js';

const createPost = async(req, res)=>{
    try {
        const {name, description, age} = req.body;
        if(!name || !description || !age){
            return res.status(400).json({message: "All fields are required"});
        }
        
        const post = await Post.create({
            name,
            description,
            age
        });

        return res.status(201).json({message: "Post is created"});
    } catch (error) {
        return res.status(500).json({message: "Internal server error ", error });
    }
}

const getPost=async(req, res)=>{
    try {
        const posts = await Post.find();
        if(!posts){
            return res.status(404).json({message: "No post is availabe"});
        }
        return res.status(200).json(posts);
        
    } catch (error) {
        return res.status(500).json({message: "Internal server error ", error });        
    }
}

const deletePost=async(req, res)=>{
    try {
        const deleted = await Post.findByIdAndDelete(req.params.id);
        if(!deleted){
            return res.status(404).json({message: "Post not found"});
        }

        return res.status(200).json({
            message: "Post deleted successfully"
        })
        
    } catch (error) {
     return res.status(500).json({message: "Internal server error ", error });       
    }
}

const updatePost=async(req, res)=>{
    try {
        // basic validation to check if the body is empty
        // {name:x, description:y, age:z}=>[name, description, age]
        if(Object.keys(req.body).length === 0){
           return res.status(400).json({message: " No data provided for the update"});
        }

        const post = await Post.findByIdAndUpdate(req.params.id, req.body,
            {new: true});

            if(!post) return res.status(404).json({message: 'Post does not found'});

            res.status(200).json({
                message: "Post updated successfully", post
            });
        
    } catch (error) {
    return res.status(500).json({message: "Internal server error ", error });    
    }
}

export{
    createPost,
    getPost,
    deletePost,
    updatePost
}