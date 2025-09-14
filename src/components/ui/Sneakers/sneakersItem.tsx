type SneakersItem = {
    id: number
    name: string
    price: number
    image: string
}

import { Drawer } from "antd"
import { useState } from "react"
import { useDrawerStore } from "../../../store/useDrawerStore"
import { Drawers } from "./drawer"
import "./sneakers.css"
export const SneakersItem = ({ id, name, price, image }: SneakersItem) => {
    const { addToDrawer }: any = useDrawerStore()
    const [open, setOpen] = useState(false);
    const pidor = ():any => {
        addToDrawer({ id, name, price, image })
        useDrawerStore.getState().removeFromDrawer(price)
        showDrawer()
    }
    const showDrawer = () => {
        setOpen(true);
    };
    const onClose = () => {
        setOpen(false);
    }
    return (
        <>
            <section className="sneakers">
                <div key={id} className="container sneakr ">
                    <div className="sneaker-item">
                        <img src={image} alt="sneakers" />
                        <h1>{name}</h1>
                        <span style={{ fontSize: 20, color: "BDBDBD" }}>Цена:</span>
                        <div className="sneaker-item-price">
                            <h2>{price} </h2>


                            <button
                                onClick={pidor}
                                className="sneakers-btn"
                            >
                                +
                            </button>
                        </div>
                        <Drawer
                            title="Корзина"

                            placement="right"
                            onClose={onClose}
                            open={open}
                        >
                            <Drawers />

                        </Drawer>
                    </div>
                </div>
            </section>

        </>
    )
}
