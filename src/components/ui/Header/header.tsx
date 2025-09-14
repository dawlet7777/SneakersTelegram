import HeaderImg from "../../../img/headerImg/header.png"
import MagazineImg from "../../../img/headerImg/magazine.svg"
import FavoriteImg from "../../../img/headerImg/favorite.svg"
import ProfileImg from "../../../img/headerImg/profile.svg"
import lineImg from "../../../img/headerImg/Line 3.png"
import './header.css'
import { Link } from "react-router-dom"
import { useState } from "react"
import { Drawer } from "antd"
import { HeaderDrawer } from "./header-drawer"
export const Header = () => {
    const [open, setOpen] = useState(false);

    const showDrawer = () => {
        setOpen(true);
    };
    const onClose = () => {
        setOpen(false);
    }
    return (
        <>
            <header>
                <div className="container ">
                    <div className="header-flex">
                        <div className="header-right">
                            <img className="header-img" src={HeaderImg} alt="2" />
                            <div className="header-title">
                                <h3>REACT SNEAKERS</h3>
                                <p>Магазин лучших кроссовок</p>
                            </div>
                        </div>
                        <div className="header-left">
                            <Link to="korzina" className="header-link">
                                <img className="magazine-img" src={MagazineImg} alt="1" />
                                <p className="header-pg">1205 руб.</p>
                            </Link>
                            <Link to="zakladki" className="header-link">
                                <img className="favorite-img" src={FavoriteImg} alt="1" />
                                <p className="header-pg">Закладки</p>
                            </Link>
                            <div onClick={()=>showDrawer()} className="header-drawer header-link">
                                <img className="profile-img" src={ProfileImg} alt="1" />
                                <p className="header-pg">Профиль</p>    
                            </div>
                            <Drawer title="Профиль"
                                placement="right"
                                onClose={onClose}
                                open={open}>
                                    <HeaderDrawer/>
                            </Drawer>
                        </div>

                    </div>

                </div>
                <img style={{ width: 1900, fontWeight: "bold", marginTop: 50, marginRight: 900 }} src={lineImg} alt="" />
            </header>

        </>
    )
}
