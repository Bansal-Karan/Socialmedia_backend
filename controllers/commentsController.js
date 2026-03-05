import CommentModel from '../models/Comment.js'
import Post from '../models/Post.js'

export const userComments = async (req, res) => {
    try {
        const { postId, content } = req.body;

        const comment = await CommentModel.create({
            text: content,
            post: postId,
            user: req.user.id
        })
        await Post.findByIdAndUpdate(postId, {
            $push: { comments: comment._id },
        });

        res.status(201).json({ message: 'Comment added!!', Comment: comment })

    } catch (err) {
        console.error('Failed to add comment', err);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getAllComments = async (req, res) => {
    try {
        const { postId } = req.body;
        const comments = await Post.findById(postId).populate('comments');
        res.status(200).json({ comments });
    } catch (err) {
        console.error('Failed to fetch comments', err);
        res.status(500).json({ message: "Internal Server Error" });
    }
}