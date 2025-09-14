import { useNavigate } from 'react-router-dom'
import Smile2 from "../../../img/BanerImg/smile2.svg"
export const Zaklad = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className='korzina-none'>
        <div  className='korzina-flex'>
          <img style={{marginLeft:90}} src={Smile2} alt="korzina" />
          <h1 style={{textAlign:'center'}} >Закладок нет :(</h1>
          <p style={{textAlign:'center'}}>Вы ничего не добавляли в закладки</p>
          <button onClick={()=>navigate("/")}>Вернуться назад</button>
        </div>
      </div>
</>

  )
}
