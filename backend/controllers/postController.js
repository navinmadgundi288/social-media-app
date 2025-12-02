import postModel from "../models/postSchema.js";

const createPost = async (req, res) => {
    const { text } = req.body;

    try {
        const post = await postModel.create({
            user: req.user,
            text,
            image: req.file?.path
        });

        res.status(200).json({ success: true, message: "Post uploaded Successfully", post });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const getPosts = async (req, res) => {
    try {
        const posts = await postModel.find().populate('user', 'username avatar').sort({ createdAt: -1 });

        res.status(200).json({ success: true, posts });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const getPostsByUser = async (req, res) => {
    try {
        const userId = req.user;
        // console.log(userId)

        if (!userId) {
            return res.status(400).json({ success: false, message: "User is not authenticated" });
        }

        const posts = await postModel.find({ user: userId });
        // if (!posts || posts.length === 0) {
        //     return res.status(404).json({ success: false, message: "No posts found" });
        // }

        res.status(200).json({ success: true, message: "Posts retrieved success", posts });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const updatePost = async (req, res) => {
    const { text } = req.body;
    const postId = req.params?.id;

    try {
        const post = await postModel.findById(postId);
        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        if (post.user.toString() !== req.user) {
            return res.status(403).json({ success: false, message: "You are not authorized to update this post" });
        }

        const updatePost = await postModel.findByIdAndUpdate(
            postId,
            {
                text: text || post.text,
                image: req.file?.path || post.image
            },
            { new: true }
        );
        // console.log(text);

        res.status(200).json({ success: true, updatePost });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const deletePost = async (req, res) => {
    const postId = req.params?.id;
    try {
        const post = await postModel.findById(postId);
        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        if (post.user.toString() !== req.user) {
            return res.status(403).json({ success: false, message: "You are not authorized to delete this post" });
        }

        await post.deleteOne();

        res.status(200).json({ success: true, message: "Post deleted Successfully" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const toggleLike = async (req, res) => {
    const postId = req.params.id;
    const userId = req.user;
    try {
        const post = await postModel.findById(postId);

        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        // if (post.user.toString() !== req.user) {
        //     return res.status(403).json({ success: false, message: "You are not authorized to delete this post" });
        // }

        const alreadyLiked = post.likes.includes(userId);
        // console.log(userId);

        if (alreadyLiked) {
            //unlike means removes userid font the likes array
            post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
        } else {
            post.likes.push(userId);//like
        }

        await post.save();
        res.status(200).json({
            success: true,
            message: alreadyLiked ? "Post Unliked" : "Post Liked",
            likes: post.likes.length
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const addComment = async (req, res) => {
    const { id: postId } = req.params;
    const { text } = req.body;
    const userId = req.user;
    
    try {
        const post = await postModel.findById(postId);

        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        // if (post.user.toString() !== req.user) {
        //     return res.status(403).json({ success: false, message: "You are not authorized to delete this post" });
        // }
        // console.log(text)

        post.comments.push({ user: userId, text });

        await post.save();

        // console.log(post);
        res.status(200).json({ success: true, message: "Comment added successfully", comment: post.comments[post.comments.length - 1] });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export { createPost, getPosts, getPostsByUser, updatePost, deletePost, toggleLike, addComment };