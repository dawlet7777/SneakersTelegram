import { AppstoreOutlined, ArrowRightOutlined, FundOutlined, MoneyCollectOutlined, PhoneOutlined, SettingOutlined, UnorderedListOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import Giga from "../../../img/BanerImg/giga.png"
import "./header.css"
export const HeaderDrawer = () => {
    const navigate=useNavigate()
 
    return (
        <>
            <div className='drawer-profile'>
                <img src={Giga} alt="" />
                <div className='drawer-flex'>
                    <h2>S.Dauletiar</h2>
                    <p>Заказов нет</p>
                </div>
            </div>
            <div  className='drawer-section'>
              <Button icon={<SettingOutlined/>}>Редактировать Профиль</Button>
              <Button onClick={()=>navigate("/korzina")}  icon={<MoneyCollectOutlined/>}>Заказы</Button>
              <Button onClick={()=>navigate("/zakladki")} icon={<UnorderedListOutlined />}>Вкладки</Button>
              <Button   icon={<AppstoreOutlined />}>Избранные</Button> 
              <Button>История Заказов</Button>
              <Button icon={<FundOutlined />}>Статистика</Button>
              <Button onClick={()=>navigate("/admin/hello")} icon={<ArrowRightOutlined />}>Перейти к админке</Button>
              <Button icon={<PhoneOutlined/>}>Связь с админом</Button>
            </div>
        </>

    )
}