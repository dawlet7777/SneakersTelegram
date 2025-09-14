import './search.css'
export const Search = () => {
    return (
        <>
            <section>
                <div className="container search">
                    <div className="search-left">
                        <h1>Все кроссовки</h1>
                    </div>
                    <div className="search-right">
                        <input type="text" placeholder='Поиск...' />
                    </div>
                </div>
            </section>
        </>
    )
}
