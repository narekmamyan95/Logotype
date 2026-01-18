import {useDispatch, useSelector} from 'react-redux';
import {useEffect, useMemo, useState} from "react";
import Header from './components/Header/Header';
import PostCard from './components/PostCard/PostCard';
import Modal from './components/Modal/Modal';
import {fetchPosts} from "./store/slices/postsSlice.js";


function App() {
    const {items} = useSelector((state) => state.posts);
    const dispatch = useDispatch();
    const [searchValue, setSearchValue] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);

    useEffect(() => {
        dispatch(fetchPosts())
    }, [dispatch])

    const filteredItems = useMemo(() => {
        if (!searchValue.trim()) {
            return items;
        }
        const query = searchValue.toLowerCase();
        return items?.filter((item) =>
            item.title?.toLowerCase().includes(query) ||
            item.text?.toLowerCase().includes(query)
        );
    }, [items, searchValue]);

    const handlePostClick = (post) => {
        setSelectedPost(post);
    };

    const handleCloseModal = () => {
        setSelectedPost(null);
    };

    return (
        <div className="wrapper">
            <Header
                searchValue={searchValue}
                setSearchValue={setSearchValue}
                isSearchOpen={isSearchOpen}
                setIsSearchOpen={setIsSearchOpen}
            />
            <main className="main">
                <div className="container">
                    <div className="posts_list">
                        {filteredItems?.map((item) => (
                            <div key={item.id} className="post_card_wrapper">
                                <PostCard post={item} onClick={() => handlePostClick(item)}/>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Modal post={selectedPost} onClose={handleCloseModal}/>
        </div>
    );
}

export default App;
