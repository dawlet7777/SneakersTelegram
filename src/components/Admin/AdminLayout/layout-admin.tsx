

import { Outlet } from 'react-router-dom'
import { MainLayout } from './AdminLayout'

export const LayoutAdmin = () => {
    return (
        <div>
            <MainLayout >
                <Outlet />
            </MainLayout>
        </div>
    )
}
