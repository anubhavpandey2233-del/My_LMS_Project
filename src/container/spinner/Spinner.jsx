import React from 'react';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

function Spinner(props) {
    return (
        <div>
            <Stack sx={{ color: 'grey.500',display: 'flex', justifyContent: 'center', alignItems: 'center'}} spacing={2} direction="row">

             
                    <CircularProgress color="success" aria-label="Loading…" />
               

            </Stack>
        </div>
    );
}

export default Spinner;