
import React, { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Box, MenuItem } from '@mui/material';
import { object, string } from 'yup';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategory } from '../../../redux/slice/category.slice';
import { DataGrid } from '@mui/x-data-grid';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { fetchCourses } from '../../../redux/slice/course.slice';
import {
    addSection,
    deleteSection,
    fetchCatToCou,
    fetchSection,
    updateSection
} from '../../../redux/slice/section.slice';
import { useDemoData } from '@mui/x-data-grid-generator';

function Section() {
    const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState(null);

    const categoryData = useSelector(state => state.category);
    const courseData = useSelector(state => state.course);
    const sectionData = useSelector(state => state.section);

    const dispatch = useDispatch();
    const { data, loading } = useDemoData({
        dataSet: 'Commodity',
        rowLength: 4,
        maxColumns: 6,
    });

    useEffect(() => {
        dispatch(fetchCategory());
        dispatch(fetchCourses());
        dispatch(fetchSection());
    }, [dispatch]);

    // -------------------------------- Dialog --------------------------------

    const handleClickOpen = () => {
        setEdit(null);
        setValues({
            category_id: '',
            course_id: '',
            name: '',
            description: ''
        });
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEdit(null);
    };

    // -------------------------------- Validation --------------------------------

    const sectionSchema = object({
        category_id: string().required("Please select category"),
        course_id: string().required("Please select course"),
        name: string().required("Please enter name..."),
        description: string().required("Please enter description...")
    });

    const formik = useFormik({
        initialValues: {
            category_id: '',
            course_id: '',
            name: '',
            description: ''
        },
        validationSchema: sectionSchema,
        onSubmit: (values, { resetForm }) => {
            const submitValues = edit
                ? { ...values, _id: edit }
                : values;

            if (edit === null) {
                dispatch(addSection(submitValues));
            } else {
                dispatch(updateSection(submitValues));
            }

            handleClose();
            resetForm();
        }
    });

    const {
        handleSubmit,
        touched,
        handleChange,
        handleBlur,
        errors,
        setValues,
        values
    } = formik;

    // -------------------------------- Edit --------------------------------

    const handleEdit = async (row) => {
        await dispatch(fetchCatToCou(row.category_id));

        setValues({
            category_id: row.category_id,
            course_id: row.course_id,
            name: row.name,
            description: row.description
        });

        setEdit(row._id);
        setOpen(true);
    };

    // -------------------------------- Category Filter --------------------------------

    const handleCategory = (categoryId) => {
        dispatch(fetchCatToCou(categoryId));

        setValues(prev => ({
            ...prev,
            category_id: categoryId,
            course_id: ''
        }));
    };

    // -------------------------------- DataGrid Columns --------------------------------

    const columns = [
        {
            field: 'category_id',
            headerName: 'Category',
            width: 160,
            renderCell: (params) => (
                categoryData?.category?.find(
                    v => v._id === params.row.category_id
                )?.name
            )
        },
        {
            field: 'course_id',
            headerName: 'Course',
            width: 180,
            renderCell: (params) => (
                courseData?.course?.find(
                    v => v._id === params.row.course_id
                )?.name
            )
        },
        {
            field: 'name',
            headerName: 'Name',
            width: 180
        },
        {
            field: 'description',
            headerName: 'Description',
            width: 250
        },
        {
            field: 'Action',
            headerName: 'Action',
            width: 150,
            sortable: false,
            renderCell: (params) => (
                <>
                    <IconButton
                        aria-label="delete"
                        onClick={() => dispatch(deleteSection(params.row))}
                    >
                        <DeleteIcon />
                    </IconButton>

                    <IconButton
                        aria-label="edit"
                        onClick={() => handleEdit(params.row)}
                    >
                        <EditIcon />
                    </IconButton>
                </>
            )
        }
    ];

    return (
        <Box>
            <h2>Section</h2>

            {/* -------------------------------- Add Section Button -------------------------------- */}

            <Button
                variant="outlined"
                onClick={handleClickOpen}
                sx={{ display: 'block', marginLeft: 'auto', mb: 2 }}
            >
                Add Section
            </Button>

            {/* -------------------------------- Dialog -------------------------------- */}

            <Dialog
                open={open}
                onClose={handleClose}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>
                    {edit ? 'Edit Section' : 'Add Section'}
                </DialogTitle>

                <DialogContent>
                    <form
                        id="section-form"
                        onSubmit={handleSubmit}
                    >
                        <TextField
                            error={Boolean(errors.category_id && touched.category_id)}
                            margin="normal"
                            name="category_id"
                            label="Category"
                            select
                            value={values.category_id}
                            fullWidth
                            onChange={(e) => handleCategory(e.target.value)}
                            onBlur={handleBlur}
                            variant="standard"
                            helperText={
                                touched.category_id ? errors.category_id : ''
                            }
                        >
                            {categoryData?.category?.map((v) => (
                                <MenuItem key={v._id} value={v._id}>
                                    {v.name}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            error={Boolean(errors.course_id && touched.course_id)}
                            margin="normal"
                            name="course_id"
                            label="Course"
                            select
                            value={values.course_id}
                            fullWidth
                            variant="standard"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            helperText={
                                touched.course_id ? errors.course_id : ''
                            }
                        >
                            {sectionData?.courseCat?.map((v) => (
                                <MenuItem key={v._id} value={v._id}>
                                    {v.name}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            error={Boolean(errors.name && touched.name)}
                            margin="normal"
                            name="name"
                            label="Name"
                            type="text"
                            value={values.name}
                            fullWidth
                            variant="standard"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            helperText={
                                touched.name ? errors.name : ''
                            }
                        />

                        <TextField
                            error={Boolean(errors.description && touched.description)}
                            margin="normal"
                            name="description"
                            label="Description"
                            type="text"
                            value={values.description}
                            fullWidth
                            variant="standard"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            multiline
                            rows={3}
                            helperText={
                                touched.description ? errors.description : ''
                            }
                        />
                    </form>
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        form="section-form"
                    >
                        Submit
                    </Button>
                </DialogActions>
            </Dialog>

            {/* -------------------------------- DataGrid -------------------------------- */}

            <Box sx={{ width: '100%' }}>
                <DataGrid
                    rows={sectionData?.section || []}
                    columns={columns}
                    getRowId={(row) => row._id}
                    initialState={{
                        pagination: {
                            paginationModel: {
                                pageSize: 10
                            }
                        }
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
                    disableRowSelectionOnClick
                />
            </Box>
        </Box>
    );
}

export default Section;
