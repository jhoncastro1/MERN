import { useEffect, useMemo, useState } from 'react';
import Modal from 'react-modal'

import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { addHours, differenceInSeconds } from 'date-fns';
import { es } from 'date-fns/locale/es';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css'
import useUiStore from '../../hooks/useUiStore';
import useCalendarStore from '../../hooks/useCalendarStore';

const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
    },
};

Modal.setAppElement('#root');
registerLocale('es', es)

const CalendarModal = () => {

    const { isDateModalOpen, closeDateModal } = useUiStore()

    const [formSubmited, setFormSubmited] = useState(false);

    const { activeEvent, startSavingEvent } = useCalendarStore();

    const [formValues, setFormValues] = useState({
        title: '',
        notes: '',
        start: new Date(),
        end: addHours(new Date(), 2)
    });

    const tittleClass = useMemo(() => {
        if (!formSubmited) return '';

        return (formValues.title.length > 0) ? 'is-valid' : 'is-invalid';

    }, [formValues.title, formSubmited])


    useEffect(() => {
        if (activeEvent) {
            setFormValues({
                _id: activeEvent._id,
                title: activeEvent.title || '',
                notes: activeEvent.notes || '',
                start: new Date(activeEvent.start),
                end: new Date(activeEvent.end),
                user: activeEvent.user || { _id: '123', name: 'Jhon' }
            });
        } else {
            setFormValues({
                _id: null,
                title: '',
                notes: '',
                start: new Date(),
                end: addHours(new Date(), 2),
                user: { _id: '123', name: 'Jhon' }
            });
        }
    }, [activeEvent]);

    const onInputChange = ({ target }) => {
        setFormValues({
            ...formValues,
            [target.name]: target.value,
        })
    }

    const onCloseModal = () => {
        closeDateModal();
    }

    const onDateChanged = (event, changing) => {
        setFormValues({
            ...formValues,
            [changing]: event
        })
    }
    const onSubmit = async (event) => {
        event.preventDefault();
        setFormSubmited(true)

        const difference = differenceInSeconds(formValues.end, formValues.start);
        if (isNaN(difference) || difference <= 0) return Swal.fire('Fechas Incorrectas', 'Revisar las fechas ingresadas', 'error');
        if (formValues.title.length <= 0) return;

        console.log(formValues);
        await startSavingEvent(formValues);
        closeDateModal();
        setFormSubmited(false);
    }

    return (
        <Modal
            isOpen={isDateModalOpen}
            onRequestClose={onCloseModal}
            style={customStyles}
            className="modal"
            overlayClassName='modal-fondo'
            closeTimeoutMS={200}
        >
            <h1> Nuevo evento </h1>
            <hr />
            <form className="container" onSubmit={onSubmit}>

                <div className="form-group mb-2">
                    <label>Fecha y hora inicio</label>
                    <DatePicker
                        locale="es"
                        selected={formValues.start}
                        className='form-control'
                        onChange={(event) => onDateChanged(event, 'start')}
                        dateFormat='Pp'
                        showTimeSelect
                        timeCaption='Hora' />

                </div>

                <div className="form-group mb-2">
                    <label>Fecha y hora fin</label>
                    <DatePicker
                        locale="es"
                        minDate={formValues.start}
                        selected={formValues.end}
                        className='form-control'
                        onChange={(event) => onDateChanged(event, 'end')}
                        dateFormat='Pp'
                        showTimeSelect
                        timeCaption='Hora' />
                </div>

                <hr />
                <div className="form-group mb-2">
                    <label>Titulo y notas</label>
                    <input
                        type="text"
                        className={`form-control ${tittleClass}`}
                        placeholder="Título del evento "
                        name="title"
                        value={formValues.title}
                        onChange={onInputChange}
                        autoComplete="off"
                    />
                    <small id="emailHelp" className="form-text text-muted">Una descripción corta</small>
                </div>

                <div className="form-group mb-2">
                    <textarea
                        type="text"
                        className="form-control"
                        placeholder="Notas"
                        rows="5"
                        value={formValues.notes}
                        onChange={onInputChange}
                        name="notes"
                    ></textarea>
                    <small id="emailHelp" className="form-text text-muted">Información adicional</small>
                </div>

                <button
                    type="submit"
                    className="btn btn-outline-primary btn-block"
                >
                    <i className="far fa-save"></i>
                    <span> Guardar</span>
                </button>

            </form>
        </Modal>
    )
}

export default CalendarModal
