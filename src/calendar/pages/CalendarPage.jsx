import { Calendar} from 'react-big-calendar'
import 'react-big-calendar/lib/css/react-big-calendar.css'

import { Navbar } from "../index"
import { getMesaggesEs, localizer } from '../../helpers'
import CalendarEvent from '../components/CalendarEvent'
import { useState } from 'react'
import CalendarModal from '../components/CalendarModal'
import useUiStore from '../../hooks/useUiStore'
import useCalendarStore from '../../hooks/useCalendarStore';
import FabAddNew from '../components/FabAddNew'
import FabDelete from '../components/FabDelete'


const CalendarPage = () => {

    const {openDateModal} = useUiStore();

    const {events,setActiveEvent} = useCalendarStore();

    const [lastView] = useState(localStorage.getItem('lastView') || 'week');    

    const eventStyleGetter = ()=>{

        const  style = {
            backgroundColor: '#347CF7',
            borderRadius: '0px',
            opacity: 0.8,
            color: 'white'
        }
        return {
            style
        }
    }

    const onDobleClick=()=>{
    //    console.log({doubleClick: event})
        openDateModal();
}

    const onSelectClick = (event) => {
        // console.log({click: event})
        setActiveEvent(event);
    }

    const onViewChanged = (event)=>{
        localStorage.setItem('lastView', event)
    }

    return (
        <>
            <Navbar />
            
                <Calendar
                    culture='es'
                    localizer={localizer}
                    events={events}
                    defaultView={lastView}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 500 }}
                    messages={getMesaggesEs()}
                    eventPropGetter={eventStyleGetter}
                    components={{
                        event: CalendarEvent,
                    }}
                    onDoubleClickEvent={onDobleClick}
                    onSelectEvent={onSelectClick}
                    onView={onViewChanged}
                />

                <CalendarModal/>
                
                <FabAddNew/>
                <FabDelete/>
                </>
    )
}

export default CalendarPage;
