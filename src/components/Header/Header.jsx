import {useEffect, useRef, useState} from 'react';
import PropTypes from 'prop-types';

import './Header.css';
import {ICONS_CONFIG, LOGO_CONFIG, MENU_ITEMS, SCROLL_HIDE_THRESHOLD} from '../../utils/constants';
import SvgIcons from "../../helpers/svgIcons.jsx";

function Header({searchValue, setSearchValue, isSearchOpen, setIsSearchOpen}) {
    const [navHidden, setNavHidden] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navRef = useRef(null);
    const headerRef = useRef(null);

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
        if (!isSearchOpen) {
            setSearchValue('');
        }
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    useEffect(() => {
        let lastY = window.scrollY;
        let distance = 0;

        const handleScroll = () => {
            const y = window.scrollY;
            const headerHeight = headerRef.current?.offsetHeight || 0;
            const isPastHeader = y > headerHeight;
            const isDown = y > lastY;

            if (isPastHeader) {
                setIsSticky(true);

                if (isDown) {
                    distance += y - lastY;
                    if (distance > SCROLL_HIDE_THRESHOLD) setNavHidden(true);
                } else {
                    distance = 0;
                    setNavHidden(false);
                }
            } else {
                setIsSticky(false);
                setNavHidden(false);
                distance = 0;
            }

            lastY = y;
        };

        window.addEventListener('scroll', handleScroll, {passive: true});
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <div className="header_top" ref={headerRef}>
                <div className="header_container">
                    <div className="logo_section">
                        <div className="logo_left">
                            <button className="hamburger_btn" onClick={toggleMobileMenu}>
                                <img
                                    src={ICONS_CONFIG.HAMBURGER.SRC}
                                    width={ICONS_CONFIG.HAMBURGER.WIDTH}
                                    height={ICONS_CONFIG.HAMBURGER.HEIGHT}
                                    alt={ICONS_CONFIG.HAMBURGER.ALT}
                                />
                            </button>
                        </div>

                        <img
                            src={LOGO_CONFIG.SRC}
                            width={LOGO_CONFIG.WIDTH}
                            height={LOGO_CONFIG.HEIGHT}
                            alt={LOGO_CONFIG.ALT}
                            className="logo"
                        />
                        <div className="header_actions">
                            <div className={`search_container ${isSearchOpen ? 'open' : ''}`}>
                                {isSearchOpen && (<input
                                    type="text"
                                    className="search_input"
                                    placeholder="Search..."
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    autoFocus
                                />)}
                                <img
                                    src={ICONS_CONFIG.SEARCH.SRC}
                                    width={ICONS_CONFIG.SEARCH.WIDTH}
                                    height={ICONS_CONFIG.SEARCH.HEIGHT}
                                    alt={ICONS_CONFIG.SEARCH.ALT}
                                    className="search_icon"
                                    onClick={toggleSearch}
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <nav
                ref={navRef}
                className={`nav_wrapper ${isSticky ? 'nav_sticky' : ''} ${navHidden ? 'nav_hidden' : ''}`}
            >
                <div className="header_nav_container">
                    <ul className="nav_list">
                        {MENU_ITEMS.map((item) => (<li key={item.id} className="nav_item">
                            <a href="#" className="nav_link">
                                {item.name}
                                {item.hasSubmenu && (
                                    <SvgIcons name='downVector'/>
                                )}
                            </a>

                            {item.submenu && (<ul className="submenu">
                                {item.submenu.map((sub) => (<li key={sub.id} className="submenu_item">
                                    <a href="#" className="submenu_link">
                                        {sub.name}
                                        <SvgIcons name='topVector'/>
                                    </a>
                                </li>))}
                            </ul>)}
                        </li>))}
                    </ul>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div className="mobile_menu_overlay" onClick={toggleMobileMenu}/>
            )}

            <div className={`mobile_menu ${isMobileMenuOpen ? 'mobile_menu_open' : ''}`}>
                <div className="mobile_menu_header">
                    <img
                        src={LOGO_CONFIG.SRC}
                        width={LOGO_CONFIG.WIDTH}
                        height={LOGO_CONFIG.HEIGHT}
                        alt={LOGO_CONFIG.ALT}
                        className="logo"
                    />
                    <button className="mobile_menu_close" onClick={toggleMobileMenu}>
                        <img
                            src={ICONS_CONFIG.CLOSE.SRC}
                            width={ICONS_CONFIG.CLOSE.WIDTH}
                            height={ICONS_CONFIG.CLOSE.HEIGHT}
                            alt={ICONS_CONFIG.CLOSE.ALT}
                        />
                    </button>
                </div>
                <ul className="mobile_nav_list">
                    {MENU_ITEMS?.map((item) => (
                        <li key={item.id} className="mobile_nav_item">
                            <a href="#" className="mobile_nav_link">
                                {item.name}
                                {item.hasSubmenu && <SvgIcons name='downVector'/>}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

Header.propTypes = {
    searchValue: PropTypes.string.isRequired,
    setSearchValue: PropTypes.func.isRequired,
    isSearchOpen: PropTypes.bool.isRequired,
    setIsSearchOpen: PropTypes.func.isRequired,
};

export default Header;
