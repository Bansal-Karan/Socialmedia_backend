import PostModel from '../models/Post.js';

export const userLikes = async (req, res) => {
  try {
    const { postId } = req.body;
    const userId = req.user.id;

    // check if user already liked the post
    const post = await PostModel.findOne({
      _id: postId,
      likes: userId
    });

    if (post) {
      // UNLIKE
      await PostModel.updateOne(
        { _id: postId },
        { $pull: { likes: userId } }
      );
    } else {
      // LIKE
      await PostModel.updateOne(
        { _id: postId },
        { $addToSet: { likes: userId } }
      );
    }

    // get updated likes count
    const updatedPost = await PostModel.findById(postId).select('likes');
    const totalLikes = updatedPost.likes.length;

    return res.status(200).json({
      message: 'Post likes updated',
      totalLikes
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error while liking the post' });
  }
};
