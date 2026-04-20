const SummaryCards = ({data}) => {

    const summaryStats = {
        "Personnel": data.reduce((acc, item) => acc + (item.category=='Personnel' ? 1 : 0)  , 0),
        "Animals"  : data.reduce((acc, item) => acc + (item.category=='Animal' ? 1 : 0)     , 0),
        "Wages"    : data.reduce((acc, item) => acc + (item.wage ? item.wage : 0)           , 0)
    }

    return (
        <div className="card-container">
            {Object.entries(summaryStats).map(([key, val]) => {
                return (
                    <div className="card">
                        <div className="card-stat">{val}</div>
                        <div className="card-desc">{key}</div>
                    </div>
                )
            })}
        </div>
    )
}

export default SummaryCards;