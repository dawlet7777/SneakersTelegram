import { ClearOutlined, DeleteOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import Dot from "../../../img/BanerImg/dot.png"
import { useDrawerStore } from '../../../store/useDrawerStore'
import "./sneakers.css"
export const Drawers = () => {
    const { drawer,totalPrice, removeFromDrawer, clearDrawer }:any = useDrawerStore()
    const tax = (totalPrice * 0.05).toFixed(0)

    return (
        <>
            <Button onClick={clearDrawer} icon={<ClearOutlined />} style={{ width: '100%' }} danger>Очистить корзину</Button>
            {
                drawer.map((item:any) => (
                    <>
                        <div key={item.id} className="drawer-item">
                            <div className='sneaker-items'>
                                <img src={item.image} alt="sneakers" />
                                <div className='sneaker-item-info'>

                                    <h3>{item.name}</h3>
                                    <div className='drawer-item-price'>
                                        <span className='drawer-span'>{item.price} руб</span>
                                        <Button style={{ padding: 10, color: 'red' }} icon={<DeleteOutlined />} danger onClick={() => removeFromDrawer(item.id)} className='drawer-btn'></Button>

                                    </div>

                                </div>

                            </div>
                        </div>

                        <hr />
                    </>
                ))
            }
            <div className='drawer-total'>
                <div className='dot'>
                    <h3>Итого:  </h3>
                    <img src={Dot} alt="" />
                    <span>{totalPrice} руб.</span>
                </div>
                <div className="dot2">
                    <h3>Налог 5%: </h3>
                    <img src={Dot} alt="" />
                    <span>{tax} руб.</span>
                </div>
                <button className='antd-btn'>Оформить заказ</button>

            </div>


        </>
    )
}


