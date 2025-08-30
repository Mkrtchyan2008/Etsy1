import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./navgation/nav";
import "./app.css";
import Home from "./home/Home";
import Categories from "./home/Categories";
import Gift from "./home/Gift";
import Kids from "./home/Kids";
import HFavorites from "./home/HFavorites";
import Fashion from "./home/Fashion";
import Registry from "./home/Register";
import Sign from "./home/Sign";
import Love from "./home/Love";
import Basket from "./home/Basket";
import Etsy from "./home/Etsy";
import FurnishingFavorites from "./home/Furnishing Favorites";
import BedFrames from "./home/BedFrames";
import SummerSels from "./home/SummerSells";
import Arrives from "./home/Arrives";
import LinenFinds from "./home/LinenFinds";
import Hosings from "./home/Hostings";
import { School } from "@mui/icons-material";
import Inspired from "./home/inspired";
import BirthdayGiftCard from "./home/BirthdayGiftCard";
import CameraStraps from "./home/CameraSrtaps";
import CustomLables from "./home/CustomLabels";
import Bigdeals1 from "./home/Bigdeals1";
import Bigdeals2 from "./home/Bigdeals2";
import Bigdeals3 from "./home/Bigdeals3";
import Bigdeals4 from "./home/Bigdeals4";
import PorceDecor from "./home/PorchDecor";
import GiftForHim from "./home/GiftForHim";
import Furnishig from "./home/Furnishig";
import Sweaters from "./home/Sweaters";
import Login from "./home/Login";
import ForgotPassword from "./home/ForgotPassword";
import UserHome from "./userhome/userhome";
import { useState } from "react";
import Nav2 from "./home/Nav2";
import Bell from "./userhome/bell";
import Listings from "./home/Listings";
import HomeDecor from "./home/HomeDecor";
import Furniture from "./home/Furniture";
import Handcrafted from "./home/HandcraftedRugs";
import Lighting from "./home/Lighting";
import Bedding from "./home/Bedding";
import KitchenDining from "./home/KitchenDining";
import WellDecor from "./home/Well Decor";
import WallArt from "./home/WallArt";
import OriginalPainting from "./home/OriginalPaintings";
import HomeImpore from "./home/HomeImprovment";
import Curtains from "./home/Curtains";
import Storage from "./home/Storage";
import Bathroom from "./home/Bathroom";
import Outdoor from "./home/Outdoor";
import Vintage from "./home/Vintage";
import GiftfortheHome from "./home/GiftfortheHome";
import HostingDecor from "./home/HostingDecor";
import Personalized from './home/Personalized'
import DiscoverShop1 from "./home/DiscoverShop1";
import DiscoverShop2 from "./home/DiscoverShop2";
import DiscoverShop3 from "./home/DiscoverShop3";
import DiscoverShop4  from "./home/DiscoverShop4";
import FallHosting from "./home/FallHosting";

function App() {


  return (
    <Router>
      <Routes>
        <Route path="/UserHome" element={
          <>
            <Nav2 />
            <UserHome />

          </>
        } />

        <Route path="*" element={
          <>
            <Nav />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Login" element={<Login />} />
              <Route path="/UserHome" element={<UserHome />} />
              <Route path="/Categories" element={<Categories />} />
              <Route path="/Gift" element={<Gift />} />
              <Route path="/Kids" element={<Kids />} />
              <Route path="/HFavorites" element={<HFavorites />} />
              <Route path="/Fashion" element={<Fashion />} />
              <Route path="/Registry" element={<Registry />} />
              <Route path="/Sign" element={<Sign />} />
              <Route path="/Love" element={<Love />} />
              <Route path="/Basket" element={<Basket />} />
              <Route path="/Etsy" element={<Etsy />} />
              <Route path="/FurnishingFavorites" element={<FurnishingFavorites />} />
              <Route path="/BedFrames" element={<BedFrames />} />
              <Route path="/SummerSels" element={<SummerSels />} />
              <Route path="/Arrives" element={<Arrives />} />
              <Route path="/LinenFinds" element={<LinenFinds />} />
              <Route path="/Hosings" element={<Hosings />} />
              <Route path="/School" element={<School />} />
              <Route path="/Inspired" element={<Inspired />} />
              <Route path="/BirthdayGiftCard" element={<BirthdayGiftCard />} />
              <Route path="/CameraStraps" element={<CameraStraps />} />
              <Route path="/CustomLables" element={<CustomLables />} />
              <Route path="/Bigdeals1" element={<Bigdeals1 />} />
              <Route path="/Bigdeals2" element={<Bigdeals2 />} />
              <Route path="/Bigdeals3" element={<Bigdeals3 />} />
              <Route path="/Bigdeals4" element={<Bigdeals4 />} />
              <Route path="/PorceDecor" element={<PorceDecor />} />
              <Route path="/GiftForHim" element={<GiftForHim />} />
              <Route path="/Furnishig" element={<Furnishig />} />
              <Route path="/Sweaters" element={<Sweaters />} />
              <Route path="/SchoolSign" element={<School />} />
              <Route path="/Listings" element={<Listings />} />
              <Route path="/ForgotPassword" element={<ForgotPassword />} />
              <Route path="/HomeDecor" element={<HomeDecor />} />
              <Route path="/Furniture" element={<Furniture />} />
              <Route path="/Handcrafted" element={<Handcrafted />} />
              <Route path="/Lighting" element={<Lighting />} />
              <Route path="/Bedding" element={<Bedding />} />
              <Route path="/KitchenDining" element={<KitchenDining />} />
              <Route path="/WellDecor" element={<WellDecor />} />
              <Route path="/WallArt" element={<WallArt />} />
              <Route path="/OriginalPainting" element={<OriginalPainting />} />
              <Route path="/HomeImpore" element={<HomeImpore />} />
              <Route path="/Curtains" element={<Curtains />} />
              <Route path="/Storage" element={<Storage />} />
              <Route path="/Bathroom" element={<Bathroom /> } />
              <Route path="/Outdoor" element={<Outdoor />} />
              <Route path="/Personalized" element={<Personalized />} />
              <Route path="/HostingDecor" element={<HostingDecor />} />
              <Route path="/GiftfortheHome" element={<GiftfortheHome />} />
              <Route path="/Vintage" element={<Vintage />} />
              <Route path="/DiscoverShop1" element={<DiscoverShop1 />}/>
              <Route path="/DiscoverShop2" element={<DiscoverShop2 />}/>
              <Route path="/DiscoverShop3" element={<DiscoverShop3 />}/>
              <Route path="/DiscoverShop4" element={<DiscoverShop4 />}/>
              <Route path="/FallHosting" element={<FallHosting />}/>
            </Routes>
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;
