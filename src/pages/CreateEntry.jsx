import { useState } from 'react'
import { supabase } from '../client'

import FormTable from '../components/FormTable'

const CreateEntry = () => {

    const [entry, setEntry] = useState({
        category: null,
        position: null, 
        name: null,
        wage: null,
        quantity: null,
        desc: ""
    })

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

    const handleSubmit = async (e) =>{
        e.preventDefault();

        var normalizedEntry = {...entry}
        normalizedEntry.wage = validateNumber(normalizedEntry.wage)
        normalizedEntry.quantity = validateNumber(normalizedEntry.quantity)

        await supabase
            .from('estate_assets')
            .insert(normalizedEntry)
            .select()

        window.location = "/"
    }

    return (
        <>
            <form>
                <FormTable 
                    entry={entry}
                    handleChange={handleChange}
                />
                <button onClick={handleSubmit}>Submit</button>
            </form>
        </>
    )
}

export default CreateEntry;