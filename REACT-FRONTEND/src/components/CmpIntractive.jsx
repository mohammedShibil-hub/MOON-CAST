import { Link } from 'react-router'
import { useState } from 'react'
import './CmpIntractive.css'

export function SearchIntract({ searchOpen, setSearchOpen }) {
    return (
        searchOpen && (
            <div className="cmp-search-overlay">
                <div className="cmp-search-box">
                    <input className="cmp-search-bar" type="text" placeholder="Search Your Dreams..." name="search1" />
                    <button className="cmp-search-close" onClick={() => setSearchOpen(false)}>
                        <img src="/images/icons/icons8-multiply-96.png" />
                    </button>
                </div>
            </div>
        )
    )
}
export function HamburgerIntract({ hamOpen, setHamOpen, setWishlistOpen }) {

    const [activePopup, setActivePopup] = useState(null);

    const togglePopup = (name) => {
        setActivePopup(activePopup === name ? null : name);
    };

    return (
        hamOpen && (
            <div className="sideNav-overlay">
                <div className="side-nav">
                    <button className="hamClose" onClick={() => setHamOpen(false)}>
                        <img src="/images/icons/icons8-multiply.png" />
                    </button>
                    <div className="hamburger-options">
                        <div className="cmp-category">
                            <div className={`option-buttons ${activePopup === 'category' ? 'active' : ''}`}
                                onClick={() => togglePopup('category')}>
                                <img src="/images/icons/icons8-category-100.png" alt="" />
                                Category
                                <i className="nav-active-dot" />
                            </div>
                            {activePopup === 'category' && (
                                <div className="cmp-nav-popup">
                                    <div className="cmp-category-popup">
                                        <a href="">New Arrivals</a>
                                        <a href="">Trendings</a>
                                        <a href="">Diecast Cars</a>
                                        <a href="">Diecast Bikes</a>
                                        <a href="">Diecast Suvs</a>
                                        <a href="">Diorama</a>
                                        <a href="">Accessories</a>
                                        <a href="">classical Models</a>
                                        <a href="">DieCast</a>
                                        <a href="">Rare Models</a>
                                        <a href="">RC Cars</a>
                                        <a href="">Hobby Grade RC</a>
                                        <a href="">Others</a>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="cmp-kids">
                            <div className={`option-buttons ${activePopup === 'kids' ? 'active' : ''}`}
                                onClick={() => togglePopup('kids')}>
                                <img src="/images/icons/icons8-toy-train-100.png" alt="" />
                                Kids
                                <i className="nav-active-dot" />
                            </div>
                            {activePopup === 'kids' && (
                                <div className="cmp-nav-popup">
                                    <div className="cmp-kids-popup">
                                        <div className="kids-coming-soon">
                                            <div className="kids-blur-options">
                                                <a href="">1 to 3 year</a>
                                                <a href="">3 to 6 year</a>
                                                <a href="">6 to 9 year</a>
                                                <a href="">9 to 13 year</a>
                                                <a href="">Electrical Cars</a>
                                                <a href="">Electrical Bikes</a>
                                                <a href="">Ride ons</a>
                                                <a href="">Plasma Cars</a>
                                            </div>
                                            <div className="kids-coming-overlay">
                                                <p>LITTLE LEGENDS <br /> LOADING...</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="cmp-brand">
                            <div className={`option-buttons ${activePopup === 'brand' ? 'active' : ''}`}
                                onClick={() => togglePopup('brand')}>
                                <img src="/images/icons/icons8-brand-100.png" alt="" />
                                Brand
                                <i className="nav-active-dot" />
                            </div>
                            {activePopup === 'brand' && (
                                <div className="cmp-nav-popup">
                                    <div className="cmp-brand-popup">
                                        <a href="">
                                            <img src="/images/banner/hotwheels-logo.jpg" alt="hotwheels brand" />
                                        </a>
                                        <a href="">
                                            <img src="/images/banner/greenlight-logo.jpg" alt="greenlight brand" />
                                        </a>
                                        <a href="">
                                            <img src="/images/banner/majorette-logo.jpg" alt="majorette brand" />
                                        </a>
                                        <a href="">
                                            <img src="/images/banner/matchbox-logo.jpg" alt="matchbox brand" />
                                        </a>
                                        <a href="">
                                            <img src="/images/banner/jada-logo.avif" alt="jada brand" />
                                        </a>
                                        <a href="">
                                            <img src="/images/banner/m2machine-logo.avif"
                                                alt="m2 machine brand" />
                                        </a>
                                        <a href="">
                                            <img src="/images/banner/mini-gt-logo.webp" alt="minigt-brand" />
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="cmp-wishlist" onClick={() => setWishlistOpen(true)}>
                            <div className="option-buttons">
                                <img src="/images/icons/icons-heart-100.png" alt="" />
                                Wishlist
                            </div>
                        </div>
                        <Link className="cmp-sell-product" to="/startSelling">
                            <div className="option-buttons">
                                <img src="/images/icons/icons8-shop-plus.png" alt="" />
                                Start Selling
                            </div>
                        </Link>
                        <Link className="cmp-about-us" to="/aboutus">
                            <div className="option-buttons">
                                <img src="/images/icons/icons8-team-100.png" alt="" />
                                About-us
                            </div>
                        </Link>
                        <Link className="cmp-contact-us" to="/contactus">
                            <div className="option-buttons">
                                <img src="/images/icons/icons8-call-100.png" alt="" />
                                Contact-us
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        )
    )
}

export function WishlistIntract({ wishlistOpen, setWishlistOpen }) {
    return (
        wishlistOpen && (
            <div className="wishlist-overlay" id="whishlist-overlay">
                <div className="cmp-wishlist-popup">
                    <div className="cmp-wish-close" onClick={() => setWishlistOpen(false)}>
                        <img src="/images/icons/icons8-multiply-96.png" alt="wish-close" />
                    </div>
                    <div className="cmp-wishlist-head">
                        <h2>wishlist</h2>
                        <p>Where legends wait for your garage</p>
                        <hr />
                    </div>
                    <div className="cmp-wishlist-content">
                        <div className="cmp-wish-products">
                            <div className="cmp-wProduct-img">
                                <img className="wishProduct-img" src="/images/product/1-24-dodge-challenger.jpg"
                                    alt="wishProduct-img" />
                            </div>
                            <div className="cmp-wProduct-details">
                                <div className="cmp-p-name">
                                    Dodge Challenger SRT Hellcat 1:24 Diecast
                                </div>
                                <div className="p-price">
                                    <div className="cmp-w-offer">- 63</div>
                                    <div className="mrp">2999</div>
                                    <div className="offer-price">1103</div>
                                </div>
                                <div className="wish-buttons">
                                    <div className="cmp-p-remove">Remove</div>
                                    <button className="cmp-p-add-cart">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                        <div className="cmp-wish-products">
                            <div className="cmp-wProduct-img">
                                <img className="wishProduct-img" src="/images/product/rollys-royce-cullinen.jpg"
                                    alt="wishProduct-img" />
                            </div>
                            <div className="cmp-wProduct-details">
                                <div className="cmp-p-name">
                                    1:32 Cullinan Diecast Metal Scale Model Car
                                </div>
                                <div className="p-price">
                                    <div className="cmp-w-offer">- 60</div>
                                    <div className="mrp">1999</div>
                                    <div className="offer-price">799</div>
                                </div>
                                <div className="wish-buttons">
                                    <div className="cmp-p-remove">Remove</div>
                                    <button className="cmp-p-add-cart">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                        <div className="cmp-wish-products">
                            <div className="cmp-wProduct-img">
                                <img className="wishProduct-img" src="/images/product/Land-Cruiser-diecast.jpg"
                                    alt="wishProduct-img" />
                            </div>
                            <div className="cmp-wProduct-details">
                                <div className="cmp-p-name">
                                    Toyota Land Cruiser LC80 1:24 Diecast Metal Car
                                </div>
                                <div className="p-price">
                                    <div className="cmp-w-offer">- 67</div>
                                    <div className="mrp">3000</div>
                                    <div className="offer-price">999</div>
                                </div>
                                <div className="wish-buttons">
                                    <div className="cmp-p-remove">Remove</div>
                                    <button className="cmp-p-add-cart">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                        <div className="cmp-wish-products">
                            <div className="cmp-wProduct-img">
                                <img className="wishProduct-img" src="/images/product/Royal-Enfield-Meteor-350.png"
                                    alt="wishProduct-img" />
                            </div>
                            <div className="cmp-wProduct-details">
                                <div className="cmp-p-name">
                                    Royal Enfield Classic 350 1:12 licensed
                                </div>
                                <div className="p-price">
                                    <div className="cmp-w-offer">- 42</div>
                                    <div className="mrp">1750</div>
                                    <div className="offer-price">999</div>
                                </div>
                                <div className="wish-buttons">
                                    <div className="cmp-p-remove">Remove</div>
                                    <button className="cmp-p-add-cart">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    )
}