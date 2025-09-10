import React from 'react'
import useUiStore from '../../hooks/useUiStore';
import useCalendarStore from '../../hooks/useCalendarStore';
import { addHours } from 'date-fns';

const FabAddNew = () => {

    const {openDateModal} = useUiStore();
    const {setActiveEvent} = useCalendarStore();

    const handleAdd = () =>{
        setActiveEvent({
                title: '',
                notes: '',
                start: new Date(),
                end: addHours( new Date(),2),
                bgColor: '#faf123',
                user:{
                    _id: '123',
                    name: 'Jhon'
                }
        })
        openDateModal(true)
    }

    return (
        <button className='btn btn-primary fab'

            onClick={handleAdd}
        >
            <i className='fas fa-plus'></i>
            
        </button>
    )
}

export default FabAddNew
