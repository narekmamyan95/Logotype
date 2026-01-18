import PropTypes from 'prop-types';
import './PostCard.css';


function PostCard({ post, onClick }) {
    return (
        <article className="post_card" onClick={onClick}>

            <div className="post_image_container">
                <img
                    src={post?.img}
                    srcSet={`${post?.img} 1x, ${post?.img_2x} 2x`}
                    alt={post?.title}
                    className="post_image"
                />
            </div>

            <div className="post_content">
                <span className="post_tags">{post?.tags}</span>
                <h2 className="post_title">{post?.title}</h2>

                <div className="post_meta">
                    <span className="post_author">{post?.autor}</span>
                    <span className="post_dot">•</span>
                    <span className="post_date">{post?.date}</span>
                    <span className="post_dot">•</span>
                    <span className="post_views">{post?.views} Views</span>
                </div>

                <p className="post_text">{post?.text}</p>
            </div>
        </article>
    );
}

PostCard.propTypes = {
    post: PropTypes.object.isRequired,
    onClick: PropTypes.func.isRequired,
};

export default PostCard;
