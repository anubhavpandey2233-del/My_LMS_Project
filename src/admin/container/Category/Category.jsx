import React, { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Box, MenuItem } from '@mui/material';
import { array, mixed, object, string } from 'yup';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { addCategory, deleteCategory, fetchCategory, searchCategory, updateCategory } from '../../../redux/slice/category.slice';
import { DataGrid } from '@mui/x-data-grid';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';
import { IMAGE_URL } from '../../../utills/url';
import { fetchCatToCou } from '../../../redux/slice/section.slice';
import TablePagination from '@mui/material/TablePagination';
import PropTypes from 'prop-types';
import Checkbox from '@mui/material/Checkbox';
import TableSortLabel from '@mui/material/TableSortLabel';
import { visuallyHidden } from '@mui/utils';
import { useDemoData } from '@mui/x-data-grid-generator';


function Category(props) {

    const [open, setOpen] = React.useState(false);
    const [update, setUpdate] = useState(null);
    const [search, setSearch] = useState()


    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const categoryData = useSelector((state) => state.category)

    console.log(categoryData);
    const dispatch = useDispatch()

    const handleCategory = (a) => {
        console.log("aaaaaaaaaaaaaaaaa", a);


        dispatch(fetchCatToCou(a))
    }


    useEffect(() => {
        dispatch(fetchCategory())
    }, [])

    let categorySchema = object({
        name: string().required("Please enter name..."),
        description: string().required("Please enter descrtiption..."),
        // category_img: mixed()
        //     .test("profileImg", "Plese select only .png,.jpg,jpeg files", function (val) {
        //         const fileType = ["image/jpg", "image/jpeg", "image/png"]

        //         console.log(val.type);


        //         return val?.every((v) => fileType.includes(v.type))

        //         // return fileType?.includes(val?.type)
        //         // console.log(val);

        //     })
        //     .test("profileImg", "Plese select files under 2MB", function (val) {
        //         return val?.every((v) => v.size < 2 * 1024 * 1024)
        //     }),
    })


    // const columns = [
    //     { field: 'name', headerName: 'Name', width: 130 },
    //     { field: 'description', headerName: 'Description', width: 130 },
    //     {
    //         headerName: 'Action',
    //         renderCell: (params) => (
    //             <>
    //                 <IconButton aria-label="delete" onClick={() => dispatch(deleteCategory(params.row._id))}>
    //                     <DeleteIcon />
    //                 </IconButton>

    //                 <IconButton aria-label="delete" onClick={() => dispatch(updateCategory(params.row._id))}>
    //                     <EditIcon />
    //                 </IconButton>
    //             </>
    //         )
    //     }

    // ]


    const formik = useFormik({
        initialValues: {
            category_id: null,
            name: '',
            description: '',
            category_img: null
        },
        validationSchema: categorySchema,
        onSubmit: (values, { resetForm }) => {
            console.log(values);

            if (update === null) {
                dispatch(addCategory(values));
                console.log("updateupdateupdateupdateupdateupdate");

            } else {
                dispatch(updateCategory(values))
                setUpdate(null)
            }
            handleClose()

            resetForm()


        },
    });
    console.log(formik.errors);


    const VisuallyHiddenInput = styled('input')({
        clip: 'rect(0 0 0 0)',
        clipPath: 'inset(50%)',
        height: 1,
        overflow: 'hidden',
        position: 'absolute',
        bottom: 0,
        left: 0,
        whiteSpace: 'nowrap',
        width: 1,
    });


    //Destructuring
    const { handleSubmit, touched, handleChange, handleBlur, errors, setValues, setFieldValue, values, setFieldTouched } = formik

    const handleEdit = (row) => {
        handleClickOpen();

        setValues({
            _id: row._id,
            category_id: row.parent_category_id,
            name: row.name,
            description: row.description,
            category_img: row.category_img
        });

        setUpdate(row._id);
    };

    console.log(update);

    const searchByName = () => {

        if (search) {

            dispatch(searchCategory(search))

        } else {
            dispatch(fetchCategory())
        }


    }


    const paginationModel = { page: 0, pageSize: 10 };

    const [order, setOrder] = React.useState('asc');
    const [orderBy, setOrderBy] = React.useState('calories');
    const [selected, setSelected] = React.useState([]);
    const [page, setPage] = React.useState(0);
    const [dense, setDense] = React.useState(false);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);


    const columns = [
        {
            field: 'parent_category_id', headerName: 'Parent Category', width: 200,
            renderCell: (params) => (
                categoryData?.category?.find((v) => v?._id === params?.row?.parent_category_id)?.name
            )
            // valueGetter: (value, row) => categoryData?.category?.find((v) => v?._id === row?.parent_category_id)?.name,
        },
        {
            field: 'name',
            headerName: 'Name',
            width: 150,
            editable: true,
        },
        {
            field: 'description',
            headerName: 'Description',
            width: 350,
            editable: true,
        },
        {
            field: 'category_img',
            headerName: 'Images',
            width: 110,
            renderCell: (params) => {
                const image = params.row.category_img;

                const imageUrl =
                    typeof image === 'string'
                        ? IMAGE_URL + image
                        : image?.url || '';

                return imageUrl ? (
                    <img
                        src={imageUrl}
                        width="50px"
                        height="50px"
                        alt="Category"
                        style={{ objectFit: 'cover' }}
                    />
                ) : null;
            }
        },
        {
            field: 'Action',
            headerName: 'Action',
            width: 160,
            renderCell: (params) => (
                <>
                    <IconButton
                        aria-label="delete"
                        onClick={() => dispatch(deleteCategory(params?.row))}
                    >
                        <DeleteIcon />
                    </IconButton>

                    <IconButton
                        aria-label="edit"
                        onClick={() => handleEdit(params?.row)}
                    >
                        <EditIcon />
                    </IconButton>
                </>
            )

        },
    ];

    const { data, loading } = useDemoData({
        dataSet: 'Commodity',
        rowLength: 4,
        maxColumns: 6,
    });

    console.log(values?.category_img, values?.category_img !== null);


    return (

        <Box>
            <h2>Category Admin</h2>
            <React.Fragment>
                <Button variant="outlined" onClick={handleClickOpen} sx={{ display: 'block', marginLeft: 'auto', mb: 2 }}>
                    Add Category
                </Button>

                {/* <input type="text"
                    placeholder='Search Name'
                    

                /> */}

                {/* <TextField
                    id="outlined-multiline-flexible"
                    label="Search"
                    multiline
                    maxRows={3}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Button variant="outlined" sx={{ ml: 2, height: '56px' }} onClick={searchByName}>
                    Search
                </Button> */}

                <Dialog open={open} onClose={handleClose}>
                    <DialogTitle>Category</DialogTitle>
                    <DialogContent>

                        <form onSubmit={handleSubmit} id="subscription-form" enctype="multipart/form-data">

                            <TextField
                                // error={errors.category_id && touched.category_id}
                                margin="normal"
                                id="category_id"
                                name="category_id"
                                label="--Select Category--"
                                select
                                value={values.category_id}
                                fullWidth
                                defaultValue="null"
                                onChange={(e) => { handleChange(e); handleCategory(e.target.value) }}
                                onBlur={handleBlur}
                                variant="standard"
                            // helperText={errors.category_id && touched.category_id ? errors.category_id : ''}
                            >
                                <MenuItem value='null'>
                                    --Select Category--
                                </MenuItem>

                                {categoryData?.category?.map((v) => (
                                    <MenuItem key={v?._id} value={v?._id}>
                                        {v?.name}
                                    </MenuItem>
                                ))}
                            </TextField>

                            <TextField
                                error={errors.name && touched.name}
                                margin="normal"
                                id="name"
                                name="name"
                                label="Name"
                                type="text"
                                value={values.name}
                                fullWidth
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="standard"
                                helperText={errors.name && touched.name ? errors.name : ''}
                            />
                            <TextField
                                error={errors.description && touched.description}
                                margin="dense"
                                id="description"
                                name="description"
                                label="Description"
                                type="text"
                                value={values.description}
                                fullWidth
                                variant="standard"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                multiline
                                rows={5}
                                helperText={errors.description && touched.description ? errors.description : ''}
                            />

                            <Button
                                component="label"
                                role={undefined}
                                variant="contained"
                                tabIndex={-1}
                                startIcon={<CloudUploadIcon />}
                            >
                                Upload files
                                <VisuallyHiddenInput
                                    name='category_img'
                                    type="file"
                                    onChange={(event) => {
                                        console.log(event.target.files[0]);

                                        // const files = Array.from(event.target.files)
                                        setFieldValue("category_img", event.target.files[0])
                                        // console.log(event.target.files[0]);

                                        setFieldTouched("category_img", true, false)

                                    }
                                    }
                                    multiple
                                />
                            </Button>
                            <p className='error'>
                                {
                                    errors.category_img && touched.category_img ? errors.category_img : ''
                                }
                            </p>

                            {/* {
                                <img src={typeof values?.category_img == 'object' ? URL.createObjectURL(values?.category_img ? values?.category_img : '') : ''} alt="" width={"100px"} height={"100px"} />
                            } */}

                            {
                                values?.category_img !== null ?
                                    values?.category_img instanceof File  ?
                                        <img src={URL.createObjectURL(values?.category_img)} width={'50px'} height={'50px'} />
                                        :
                                        values?.category_img?.url ?
                                            <img src={values?.category_img?.url} width={'50px'} height={'50px'} />
                                            :
                                            <img src={IMAGE_URL + values?.category_img} width={'50px'} height={'50px'} />

                                    : null
                            }


                            {/* {
                                values?.category_img ?

                                    values?.category_img.map((v) => (
                                        typeof v == 'object' ?
                                            <img src={URL.createObjectURL(v)} width={'50px'} height={'50px'} />
                                            :
                                            <img src={IMAGE_URL+v?.[0]} width={'50px'} height={'50px'} />

                                    ))
                                    : null
                            } */}


                        </form>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose}>Cancel</Button>
                        <Button type="submit" form="subscription-form">
                            Submit
                        </Button>
                    </DialogActions>
                </Dialog>
            </React.Fragment>



            <DataGrid
                rows={categoryData.category}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 10,
                        },
                    },
                }}
                loading={loading}
                slotProps={{
                    toolbar: {
                        printOptions: { disableToolbarButton: true },
                    },
                }}
                showToolbar
                pageSizeOptions={[10, 20]}
                checkboxSelection
                getRowId={(row) => row._id}
                sx={{ border: 0 }}
            />
        </Box>
    );
}

export default Category;