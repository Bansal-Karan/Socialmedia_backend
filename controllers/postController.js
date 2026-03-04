import postModel from '../models/Post.js';

export const createPost = async (req, res) => {

    try {
        const { content } = req.body;

        const user = req.user

        const newPost = await postModel.create({
            postBy: user.id,
            content,
        })
        res.status(201).json({ message: 'Post created successfully!!', Post: newPost })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error while creating Post!!' })
    }
}

export const updatePost = async (req, res) => {
    try {
        const { postId, content } = req.body;
        const existingUser = await postModel.findById(postId)

        if (!existingUser) return res.status(500).json({ message: "Post does not exist!!" })

        const updatedPost = await postModel.findByIdAndUpdate(postId, { content }, { new: true })

        res.status(201).json({ message: "Post updated successfully!!", Post: updatedPost })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error while updating Post!!' })
    }
}

export const deletePost = async (req, res) => {
    try {

        const { postId } = req.params;
        console.log(postId)

        const existingPost = await postModel.findById(postId)

        if (!existingPost) return res.status(500).json({ message: "Post does not exist!!" })
        await postModel.findByIdAndDelete(postId)

        res.status(201).json({ message: "Post deleted successfully!!" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error while deleting Post!!' })
    }
}

export const getAllPosts = async (req, res) => {
    try {
        // populate postBy email and also populate each comment's user with email
        const posts = await postModel
            .find()
            .populate("postBy", "email")
            .populate({
                path: "comments",
                populate: { path: "user", select: "email" }
            })
            .sort({ createdAt: -1 });
        res.status(200).json({ posts });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error while fetching posts!!" });
    }
}