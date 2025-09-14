import { useNavigate } from 'react-router-dom'
import Smile from "../../../img/BanerImg/smile.svg"
import "./korzina.css"
export const Korzina = () => {
  const navigate = useNavigate()


  return (
    <>
      <div className='korzina-none'>
        <div className='korzina-flex'>
          <img className='korzina-img' src={Smile} alt="korzina" />
          <h1>У вас нет заказов</h1>
          <p>Вы нищеброд?  <br /> Оформите хотя бы один заказ.</p>
          <button onClick={()=>navigate("/")}>Вернуться назад</button>
        </div>
      </div>
</>
  )
}
