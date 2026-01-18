import PropTypes from 'prop-types';
import './Modal.css';


function Modal({post, onClose}) {
    if (!post) return null;

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="modal_backdrop" onClick={handleBackdropClick}>
            <div className="modal_content">
                <button className="modal_close" onClick={onClose}>×</button>
                <h2 className="modal_title">{post.title}</h2>
                <p className="modal_text">{post.text}</p>
            </div>
        </div>
    );
}

Modal.propTypes = {
    post: PropTypes.object,
    onClose: PropTypes.func.isRequired,
};

export default Modal;
