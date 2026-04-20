const FormTable = ({entry, handleChange}) => {
    
    // maps col names to display names
    const displayNames = [
        ['name', 'Name'],
        ['category', 'Category'],
        ['position', 'Role'],
        ['wage', 'Wage'],
        ['quantity', 'Quantity'],
    ]

    return(
        <table>
            <tbody>
                {displayNames.map(([key, displayName])=>{
                    const isDisabled = entry &&
                        key=='wage'     && (entry.category != 'Personnel') ||
                        key=='quantity' && (entry.category == 'Personnel')

                    return(
                        <tr key={key}>
                            <td>
                                <label for={key}>{displayName}</label>
                            </td>
                            <td>
                                {isDisabled ? 
                                    (<img src="/cross.png" className="cross-icon"/>) :
                                    <input type='text' value={entry ? entry[key] : ''} id={key} name={key} onChange={handleChange}></input>
                                }
                            </td>
                        </tr>
                    )
                })}

                <tr>
                    <td className='vert-align'>
                        <label for='desc'>Description</label>
                    </td>
                    <td>
                        <textarea value={entry ? entry['desc'] : ''} id='desc' name='desc' onChange={handleChange}></textarea>
                    </td>
                </tr>
            </tbody>
        </table>
    )
}

export default FormTable;