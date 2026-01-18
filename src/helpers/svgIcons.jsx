import PropTypes from 'prop-types';

const SvgIcon = ({name}) => {
    const icons = {
        downVector: (
            <svg className="chevron" width="10" height="6" viewBox="0 0 10 6" fill="none"
                 xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L9 1" stroke="black" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        ),
        topVector: (
            <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L1 9" stroke="black" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        ),
    };


    return icons[name] || null;
};

SvgIcon.propTypes = {
    name: PropTypes.string
}

export default SvgIcon;
