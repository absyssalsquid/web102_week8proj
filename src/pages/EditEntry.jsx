import {useEffect, useState} from 'react'
import {useParams} from 'react-router'

import FormTable from '../components/FormTable'

import { supabase } from '../client'

const EditEntry = () => {
    const {id} = useParams()
    const [entry, setEntry] = useState({})

    useEffect(() => {
        const fetchRecord = async() => {
            const {data} = await supabase
                .from('estate_assets')
                .select()
                .eq('id', id)
            
            console.log('Received')
            console.log(data[0])
            setEntry(data[0])
        }
        fetchRecord();
    },[])

    const validateNumber = (num) => {
        if (num == "" || num == null) return null;
        if (isNaN(Number(num))) return null;
        return Number(num)
    }

    const handleChange = (event) => {
        const {name, value} = event.target
        var newEntry = {
            ...entry,
            [name]:value,
        }

        if (newEntry.category == 'Personnel'){
            if (newEntry.quantity != null)
                newEntry.quantity = null
        }
        else {
            if (newEntry.wage != null)
                newEntry.wage = null
        }

        console.log(newEntry);
        setEntry(newEntry)
    }
    
    const updateEntry = async(event) => {
        event.preventDefault();

        var normalizedEntry = {...entry}
        normalizedEntry.wage = validateNumber(normalizedEntry.wage)
        normalizedEntry.quantity = validateNumber(normalizedEntry.quantity)

        // console.log('Update')
        // console.log(normalizedEntry)

        await supabase
            .from('estate_assets')
            .update(normalizedEntry)
            .eq('id', id)
        window.location ="/";
    }

    const deleteEntry = async(event) => {
        event.preventDefault()
        await supabase
            .from('estate_assets')
            .delete()
            .eq('id', id)
        window.location ="/";
    }

    return(
        <form onSubmit={(e) => e.preventDefault()}>
            <FormTable 
                entry={entry}
                handleChange={handleChange}
            />
            <button onClick={updateEntry}>Edit</button>
            <button onClick={deleteEntry} className='delete'>Delete</button>
        </form>
    )
}

export default EditEntry;
