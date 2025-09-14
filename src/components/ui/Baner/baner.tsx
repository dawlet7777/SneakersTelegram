import Logo from "../../../img/BanerImg/Logo.png"
import Kermit from "../../../img/BanerImg/kermit.png"
import './baner.css'
export const Baner = () => {
    return (
        <>
            <section>
                <div className="container section">
                    <div className="baner-left">
                        <img className='baner-img' src={Logo} alt="" />
                        <h1 className="baner-h1">
                            <span>Stan Smith,</span>
                            <br /> Forever!
                        </h1>
                        
                        <button  className="baner-btn">Купить</button>
                        
                    </div>
                    <div className="baner-right">
                        <img className="kermit" src={Kermit} alt="" />
                    </div>
                </div>
                
            </section>
        </>
    )
}
