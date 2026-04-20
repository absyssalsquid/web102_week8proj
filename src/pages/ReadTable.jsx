import {useEffect, useState} from 'react'
import { Link } from 'react-router'

import FormTable from '../components/FormTable'
import SummaryCards from '../components/SummaryCards'
import { supabase } from '../client'

const ReadData = () =>{
    const [dataTable, setDataTable] = useState([])

    useEffect(() => {
        const fetchData = async() => {
            const {data} = await supabase
                .from('estate_assets')
                .select()
                .order('category', { ascending: false })
                .order('position', { ascending: true })
            
            setDataTable(data)
        }
        fetchData();
    },[]);

    const displayNames = [
        ['name', 'Name'],
        ['category', 'Category'],
        ['position', 'Role'],
        ['wage', 'Wage'],
        ['quantity', 'Qty.'],
    ]

    return(
        <>
            <SummaryCards data={dataTable}/>

            <table className='complete'>
                <thead>
                    <tr>
                        {displayNames.map(([__, displayName]) => (<td>{displayName}</td>))}
                        <td></td>
                    </tr>
                </thead>
                <tbody>
                    {dataTable.map((item) => {
                        return (
                            <tr>
                                {displayNames.map(([colName, __]) => (<td>{item[colName]}</td>))}

                                <td className='edit-col'>
                                    <Link to={'edit/'+item.id}>
                                    <img className='edit-icon' src='./quillpen.png'/>
                                    </Link>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </>
    )
}

export default ReadData;