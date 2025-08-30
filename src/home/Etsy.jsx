import { Link } from "react-router-dom";

function Etsy() {
    return (
        <>
            <section className="Etsy-section1">
                <div className="container">
                    <div className="contents">
                        <Link to="/FurnishingFavorites" className="content-1">
               
                        
                        </Link>
                        <Link to="/BedFrames" className="content-2"></Link>
                    </div>
                </div>
            </section>

            <section className="Etsy-section2">
                <div className="container">
                    <div className="contents">
                        <div className="content1">
                            <h2>Discover our best of summer 2025</h2>
                        </div>
                        <div className="content2">
                            <Link to="/Arrives"><div className="cont"><p>New Arrives</p></div></Link>
                            <Link to="/SummerSels"><div className="cont cont-2"><p>Top 100 Summer sellers</p></div></Link>
                            <Link to="/LinenFinds"><div className="cont"><p>Top 100 Linen Finds</p></div></Link>
                            <Link to="/Hosings"><div className="cont"><p>Top 100 Hostings</p></div></Link>
                            <Link to="/School"><div className="cont"><p>Top 100 Back to School</p></div></Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="Etsy-section3">
                <div className="container">
                    <div className="contents">
                        <div className="cont-1">
                            <h3>Etsy-special gifts for birthday</h3>
                            <Link to="/Inspired"><p>Get inspired</p></Link>
                        </div>
                        <Link to="/BirthdayGiftCard"><div className="cont cont-2"><h4>Birthday Gift Card and money Holders</h4></div></Link>
                        <Link to="/CameraStraps"><div className="cont cont-3"><h4>Camera Straps</h4></div></Link>
                        <Link to="/CustomLables"><div className="cont cont-4"><h4>Custom Labels</h4></div></Link>
                    </div>
                </div>
            </section>
            <section className="Etsy-section4">
                <div className="container">
                    <div className="contents">
                        <div className="cont-1">
                            <h1>Today big deals</h1>
                        </div>
                        <div className="cont-2">
                            <Link to="/Bigdeals1">
                                <div className="cont">
                                    <p>Person Alized</p>
                                    <h3>usd 15.88</h3>
                                    <h5>Free shiping</h5>
                                </div>
                            </Link>
                            <Link to="/Bigdeals3">
                                <div className="cont">
                                    <p>Person Alized</p>
                                    <h3>usd 25.75</h3>
                                    <h5>Free shiping</h5>

                                </div>
                            </Link>
                            <Link to="/Bigdeals3">
                                <div className="cont">
                                    <p>Custom Amber</p>
                                    <h3>usd 5.3</h3>
                                    <h5>Biggist sale</h5>

                                </div>
                            </Link>
                            <Link to="/Bigdeals4">
                                <div className="cont">
                                    <p>Person Alized</p>
                                    <h3>usd 7.34</h3>
                                    <h5>Free shiping</h5>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className="Etsy-section5">
                <div className="container">
                    <div className="contents">
                        <div className="cont-1">
                            <h2>Save now on standout styles</h2>
                        </div>
                        <div className="cont-2">
                            <Link to="/PorceDecor">
                                <div className="cont">
                                    <h3>Porch Decor</h3>
                                    <p>up to 20% off</p>
                                </div>

                            </Link>
                            <Link to="/GiftForHim">
                                <div className="cont">
                                    <h3>Gift for Him</h3>
                                    <p>up to 30% off</p>
                                </div>
                            </Link>
                            <Link to="/SchoolSign">
                                <div className="cont">
                                    <h3>School Signs</h3>
                                    <p>up to 30% off</p>
                                </div>
                            </Link>
                            <Link to="/Sweaters">
                                <div className="cont">
                                    <h3>Sweaters</h3>
                                    <p>up to 20% off</p>
                                </div>
                            </Link>
                            <Link to="/Furnishig">
                                <div className="cont">
                                    <h3>Furnishig</h3>
                                    <p>up to 20% off</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className="Etsy-section6">
                <div className="container">
                    <div className="contents">
                        <div className="content-1">
                            <div className="cont1">
                                <h3>Editors' Picks</h3>
                                <h1>Kids & Baby Favorites</h1>
                                <p>Your one-stop shop for cloting,decor,toys, and more,that all children will love</p>
                                <Link>
                                    <span>
                                        Shop these unique finds
                                    </span>
                                </Link>
                            </div>
                            <Link>
                                <div className="cont cont2">

                                </div>
                            </Link>
                            <Link>
                                <div className="cont cont3">

                                </div>
                            </Link>
                        </div>
                        <div className="content-2">
                            <Link>
                                <div className="cont">

                                </div>
                            </Link>
                            <Link>
                                <div className="cont">

                                </div>
                            </Link>
                            <Link>
                                <div className="cont">

                                </div>
                            </Link>
                            <Link>
                                <div className="cont">

                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
}
export default Etsy;
