export const API_BASE_URL = 'https://cloud.codesupply.co/endpoint/react';
export const POSTS_ENDPOINT = '/data.json';

export const SCROLL_HIDE_THRESHOLD = 200;
export const LOGO_CONFIG = {
    SRC: '/Logo.png',
    WIDTH: 181,
    HEIGHT: 27,
    ALT: 'logo'
};
export const ICONS_CONFIG = {
    HAMBURGER: {
        SRC: '/Combined Shape.png',
        WIDTH: 25,
        HEIGHT: 17,
        ALT: 'menu'
    },
    CLOSE: {
        SRC: '/x.png',
        WIDTH: 14,
        HEIGHT: 14,
        ALT: 'close'
    },
    SEARCH: {
        SRC: '/Search-icon.png',
        WIDTH: 16,
        HEIGHT: 16,
        ALT: 'search-icon'
    }
};
export const MENU_ITEMS = [
    {
        id: 0,
        name: 'Demos',
        hasSubmenu: true,
    },
    {
        id: 1,
        name: 'Post',
        hasSubmenu: true,
        submenu: [
            {id: 10, name: 'Post Header'},
            {id: 11, name: 'Post Layout'},
            {id: 12, name: 'Share Buttons'},
            {id: 13, name: 'Gallery Post'},
            {id: 14, name: 'Video Post'},
        ],
    },
    {
        id: 2,
        name: 'Features',
        hasSubmenu: true,
    },
    {
        id: 3,
        name: 'Categories',
        hasSubmenu: true,
    },
    {
        id: 4,
        name: 'Shop',
        hasSubmenu: true,
    },
    {
        id: 5,
        name: 'Buy Now',
        hasSubmenu: false,
    },
];
