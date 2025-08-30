import { Link } from "react-router-dom";

function Nav2() {
    return (
        <>
            <header className="header">
                <div className="container">
                    <div className="contents">
                        <div className="content-1">
                            <Link to="/Etsy" className="logo">
                                <h1>Etsy</h1>
                            </Link>
                            <div className="categories">
                                <i className='bx bx-menu'></i>
                                <Link to="/Categories">
                                    <h3>Categories</h3>

                                </Link>
                            </div>
                            <div className="search">
                                <input type="search" placeholder="Search for anything" />
                                <i className='bx bx-search'></i>
                            </div>

                            <Link to="/Login">
                                <h4>Login</h4>

                            </Link>
                            <div className="icons">
                                <Link to="/Love">
                                    <i className='bx bx-heart heart'></i>
                                </Link>
                                <Link to="/Gift">
                                    <i className='bx bx-gift'></i>
                                </Link>
                                <Link to="/Basket">
                                    <i className='bx bx-basket'></i>

                                </Link>
                                <Link>
                                    <i class='bx bx-bell' ></i>
                                </Link>
                                <Link>
                                <i class='bx bx-user-circle' ></i>
                                
                                </Link>
                            </div>
                        </div>
                        <div className="content-2">
                            <div className="cont-2-context">
                                <div className="cont">
                                    <i className='bx bx-gift'></i>
                                    <Link to="/Gift">
                                        <p>Gifts</p>

                                    </Link>
                                </div>
                                <div className="cont">
                                    <Link to="/Kids">
                                        <p>Kids & Baby Favorites</p>

                                    </Link>
                                </div>
                                <div className="cont">
                                    <Link to="/HFavorites">
                                        <p>Home Favorites</p>

                                    </Link>
                                </div>
                                <div className="cont">
                                    <Link to="/Fashion">
                                        <p>Fashion Finds</p>
                                    </Link>
                                </div>
                                <div className="cont">
                                    <Link to="/Registry">
                                        <p>Registry</p>

                                    </Link>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Nav2;
