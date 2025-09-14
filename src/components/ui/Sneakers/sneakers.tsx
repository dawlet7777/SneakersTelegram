// Sneakers.tsx

import { useGetSneakers } from '../../../services/sneakers.api'
import { Spin } from 'antd'
import { SneakersItem } from './sneakersItem'
import "./sneakers.css"
export const Sneakers = () => {

    const { data, isLoading, isError } = useGetSneakers()

    if (isLoading) return <div><Spin style={{display:'flex',justifyContent:'center'}} /></div>
    if (isError) return <div>Error...</div>

    return (
        <section id='sectionSneakers' className="sneakers-section">
            <div className="container">
                {
                    data?.map((item) => (
                        <div className='sneak'>
                            <SneakersItem
                                key={item.id}
                                id={item.id}
                                name={item.name}
                                price={item.price}
                                image={item.image}
                            />
                        </div>
                    ))
                }
            </div>
        </section>
    )
}