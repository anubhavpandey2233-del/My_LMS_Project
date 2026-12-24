import { useSnackbar } from 'notistack';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetAlert } from '../../redux/slice/alert.slice';

function Alert(props) {

    const { enqueueSnackbar, closeSnackbar } = useSnackbar();

    const alert = useSelector((state) => state.alert)
    console.log("alertalertalert", alert);

    const dispatch = useDispatch()

    useEffect(() => {

        if (alert.text != '') {
            enqueueSnackbar(
                alert.text,
                {
                    anchorOrigin: {
                        vertical: 'top',
                        horizontal: 'right'
                    },
                    variant: alert.variant
                }
            )
        }

        setTimeout(() => {
            dispatch(resetAlert(alert.text))
        }, 3000)

    }, [alert.text])


    return (
        <div>

        </div>
    );
}

export default Alert;