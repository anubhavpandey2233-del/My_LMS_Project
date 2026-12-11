import React, { useEffect, useState } from 'react';
import { Form, Formik } from 'formik';
import { mixed, object, string } from 'yup';
import TextBox from '../../../container/TextBox';
import { useDispatch, useSelector } from 'react-redux';
import FileUpload from '../../../container/FileUpload';
import { IMAGE_URL } from '../../../utills/url';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { fetchCategory } from '../../../redux/slice/category.slice';
import { DataGrid } from '@mui/x-data-grid';
import {
    useAddCourseMutation,
    useDeleteCourseMutation,
    useEditCourseMutation,
    useGetAllCourseQuery
} from '../../../redux/api/course.api';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import { useDemoData } from '@mui/x-data-grid-generator';

function Courses(props) {

    const [rtkUpdate, setRtkUpdate] = useState({});
    const [open, setOpen] = useState(false);

    const categoryData = useSelector((state) => state.category);

    const dispatch = useDispatch();

    // -------------------------------------------- RTK Query Start -----------------------------------

    const {
        data,
        isError,
        isLoading
    } = useGetAllCourseQuery();

    const [addCourseData] = useAddCourseMutation();
    const [deleteCourseData] = useDeleteCourseMutation();
    const [editCourseData] = useEditCourseMutation();

    // -------------------------------------------- RTK Query End -----------------------------------

    useEffect(() => {
        dispatch(fetchCategory());
    }, [dispatch]);

    // -------------------------------------------- Dialog -----------------------------------

    const handleClickOpen = () => {
        setRtkUpdate({});
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setRtkUpdate({});
    };

    // -------------------------------------------- Validation -----------------------------------

    const yupSchema = object({

        category_id: string(),

        name: string()
            .required("Please enter course name"),

        description: string()
            .required("Please enter description"),

        fees: string()
            .required("Please enter fees"),

        level: string()
            .required("Please select level"),

        language: string()
            .required("Please select language"),

        course_img: mixed()
            .test(
                "course_img",
                "Please select only .png, .jpg, jpeg files",
                function (val) {

                    const fileType = [
                        "image/jpg",
                        "image/jpeg",
                        "image/png"
                    ];

                    let flag = true;

                    val?.map((v) => {
                        if (typeof v === 'string') {
                            flag = false;
                        }
                    });

                    if (flag) {

                        if (Array.isArray(val)) {

                            return val.every((v) =>
                                fileType.includes(v.type)
                            );

                        } else {

                            return !val || fileType.includes(val.type);

                        }

                    } else {

                        return true;

                    }
                }
            )
            .test(
                "course_img",
                "Please select files under 2MB",
                function (val) {

                    let flag = true;

                    val?.map((v) => {
                        if (typeof v === 'string') {
                            flag = false;
                        }
                    });

                    if (flag) {

                        if (Array.isArray(val)) {

                            return val.every(
                                (v) => v.size < 2 * 1024 * 1024
                            );

                        } else {

                            return !val ||
                                val.size < 2 * 1024 * 1024;

                        }

                    } else {

                        return true;

                    }
                }
            )
    });

    // -------------------------------------------- Select Options -----------------------------------

    const selectLevel = [
        {
            value: '',
            label: 'Select level'
        },
        {
            value: 'beginner',
            label: 'Beginner'
        },
        {
            value: 'intermidiate',
            label: 'Intermidiate'
        },
        {
            value: 'advance',
            label: 'Advance'
        }
    ];

    const selectLanguage = [
        {
            value: '',
            label: 'Select Language'
        },
        {
            value: 'English',
            label: 'English'
        },
        {
            value: 'Hindi',
            label: 'Hindi'
        },
        {
            value: 'Gujarati',
            label: 'Gujarati'
        }
    ];

    // -------------------------------------------- Edit -----------------------------------

    const handleEdit = (row) => {

        setRtkUpdate(row);
        setOpen(true);

    };

    // -------------------------------------------- DataGrid Columns -----------------------------------

    const columns = [

        {
            field: 'category_id',
            headerName: 'Category',
            width: 120,

            renderCell: (params) => {

                return categoryData?.category?.find(
                    (v) => v?._id === params?.row?.category_id
                )?.name;

            }
        },

        {
            field: 'name',
            headerName: 'Name',
            width: 150
        },

        {
            field: 'description',
            headerName: 'Description',
            width: 180
        },

        {
            field: 'fees',
            headerName: 'Fees',
            type: 'number',
            width: 110
        },

        {
            field: 'level',
            headerName: 'Level',
            width: 120
        },

        {
            field: 'language',
            headerName: 'Language',
            width: 120
        },

        {
            field: 'course_img',
            headerName: 'File',
            width: 180,

            renderCell: (params) => {

                return params?.row?.course_img?.map((v, index) => {

                    if (typeof v === 'object') {

                        return (
                            <img
                                key={index}
                                src={URL.createObjectURL(v)}
                                width="50px"
                                height="50px"
                                alt="course"
                            />
                        );

                    } else {

                        return (
                            <img
                                key={index}
                                src={IMAGE_URL + v}
                                width="50px"
                                height="50px"
                                alt="course"
                            />
                        );

                    }

                });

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
                        onClick={() =>
                            deleteCourseData(params?.row)
                        }
                    >
                        <DeleteIcon />
                    </IconButton>

                    <IconButton
                        aria-label="edit"
                        onClick={() =>
                            handleEdit(params?.row)
                        }
                    >
                        <EditIcon />
                    </IconButton>

                </>

            )
        }

    ];

    // -------------------------------------------- Return -----------------------------------

    const { loading } = useDemoData({
        dataSet: 'Commodity',
        rowLength: 4,
        maxColumns: 6,
    });


    return (

        <div>

            <Formik

                initialValues={
                    Object.keys(rtkUpdate).length > 0
                        ? rtkUpdate
                        : {
                            category_id: "",
                            name: "",
                            description: "",
                            fees: "",
                            level: "",
                            language: "",
                            course_img: []
                        }
                }

                enableReinitialize={true}

                validationSchema={yupSchema}

                onSubmit={async (values, { resetForm }) => {

                    console.log("Course Values:", values);

                    if (Object.keys(rtkUpdate).length === 0) {

                        await addCourseData(values);

                    } else {

                        await editCourseData(values);

                    }

                    resetForm();
                    handleClose();

                }}
            >

                {(fd) => (

                    <>

                        {/* -------------------------------- Add Course Button -------------------------------- */}

                        <Button
                            variant="outlined"
                            onClick={handleClickOpen}
                            sx={{ display: 'block', marginLeft: 'auto' ,mb:2}}
                        >
                            Add Course
                        </Button>

                        {/* -------------------------------- Dialog -------------------------------- */}

                        <Dialog
                            open={open}
                            onClose={handleClose}
                            fullWidth
                            maxWidth="sm"
                        >

                            <DialogTitle>

                                {
                                    Object.keys(rtkUpdate).length > 0
                                        ? 'Edit Course'
                                        : 'Add Course'
                                }

                            </DialogTitle>

                            <DialogContent>

                                <Form
                                    id="course-form"
                                    encType="multipart/form-data"
                                >

                                    <TextBox
                                        name="category_id"
                                        label="Category"
                                        select
                                        categoryData={
                                            categoryData?.category
                                        }
                                    />

                                    <TextBox
                                        name="name"
                                        type="text"
                                        label="Course"
                                    />

                                    <TextBox
                                        name="description"
                                        type="text"
                                        label="Description"
                                    />

                                    <TextBox
                                        name="fees"
                                        type="text"
                                        label="Fees"
                                    />

                                    <TextBox
                                        name="level"
                                        type="text"
                                        selectLevel={selectLevel}
                                        select
                                    />

                                    <TextBox
                                        name="language"
                                        type="text"
                                        selectLanguage={selectLanguage}
                                        select
                                    />

                                    <FileUpload
                                        name="course_img"
                                        type="file"
                                        multiple={true}
                                    />

                                </Form>

                            </DialogContent>

                            <DialogActions>

                                <Button onClick={handleClose}>
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    form="course-form"
                                >
                                    Submit
                                </Button>

                            </DialogActions>

                        </Dialog>

                        {/* -------------------------------- DataGrid -------------------------------- */}

                        <DataGrid
                            rows={data?.data || []}
                            columns={columns}

                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 10
                                    }
                                }
                            }}

                            slotProps={{
                                toolbar: {
                                    printOptions: { disableToolbarButton: true },
                                },
                            }}
                            showToolbar

                             pageSizeOptions={[10, 20]}

                            checkboxSelection

                            getRowId={(row) => row._id}

                            disableRowSelectionOnClick
                        />

                    </>

                )}

            </Formik>

        </div>

    );
}

export default Courses;