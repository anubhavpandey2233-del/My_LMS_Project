import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategory } from '../../../redux/slice/category.slice';
import { Form, Formik } from 'formik';
import { fetchSection } from '../../../redux/slice/section.slice';
import { mixed, number, object, string } from 'yup';
import TextBox from '../../../container/TextBox';
import { useGetAllCourseQuery } from '../../../redux/api/course.api';
import FileUpload from '../../../container/FileUpload';
import { DataGrid } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import IconButton from '@mui/material/IconButton';
import {
    useAddContentMutation,
    useDeleteContentMutation,
    useEditContentMutation,
    useGetAllContentQuery
} from '../../../redux/api/content.api';
import { IMAGE_URL } from '../../../utills/url';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';

function Content(props) {

    const [rtkUpdate, setRtkUpdate] = useState({});
    const [selectCou, setSelectCou] = useState([]);
    const [selectSec, setSelectSec] = useState([]);
    const [open, setOpen] = useState(false);

    const categoryData = useSelector((state) => state.category);
    const sectionData = useSelector((state) => state.section);

    const dispatch = useDispatch();

    // -------------------------------------------- RTK Query Start -----------------------------------

    const {
        data,
        isError,
        isLoading
    } = useGetAllCourseQuery();

    const {
        data: contentData,
        isError: contentError,
        isLoading: contentLoading
    } = useGetAllContentQuery();

    const [addContentData] = useAddContentMutation();
    const [deleteContentData] = useDeleteContentMutation();
    const [updateContentData] = useEditContentMutation();

    // -------------------------------------------- RTK Query End -----------------------------------

    useEffect(() => {
        dispatch(fetchCategory());
        dispatch(fetchSection());
    }, [dispatch]);

    // -------------------------------------------- Dialog -----------------------------------

    const handleClickOpen = () => {
        setRtkUpdate({});
        setSelectCou([]);
        setSelectSec([]);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setRtkUpdate({});
        setSelectCou([]);
        setSelectSec([]);
    };

    // -------------------------------------------- Validation -----------------------------------

    const contentSchema = object({
        category_id: string().required("Please select category"),
        course_id: string().required("Please select course"),
        section_id: string().required("Please select section"),
        type: string().required("Please select type"),
        name: string().required("Please enter name..."),
        order: number().required("Please enter order..."),
        description: string().required("Please enter description..."),
        content_file: mixed().required("Please select video")
    });

    // -------------------------------------------- Edit -----------------------------------

    const handleEdit = (row) => {

        setRtkUpdate(row);

        const selectedCategory = row?.category_id;

        const selectCourse = data?.data?.filter(
            (v) => v?.category_id === selectedCategory
        );

        const selectSection = sectionData?.section?.filter(
            (v) => v?.category_id === selectedCategory
        );

        setSelectCou(selectCourse || []);
        setSelectSec(selectSection || []);

        setOpen(true);
    };

    // -------------------------------------------- Filter Course & Section -----------------------------------

    const filterCourse = (c_id) => {

        console.log("Selected Category ID:", c_id);

        const selectCourse = data?.data?.filter(
            (v) => v?.category_id === c_id
        );

        console.log("Selected Courses:", selectCourse);

        setSelectCou(selectCourse || []);

        const selectSection = sectionData?.section?.filter(
            (v) => v?.category_id === c_id
        );

        console.log("Selected Sections:", selectSection);

        setSelectSec(selectSection || []);
    };

    // -------------------------------------------- Type -----------------------------------

    const Type = [
        { value: '', label: 'Select Type' },
        { value: 'Free', label: 'Free' },
        { value: 'Paid', label: 'Paid' }
    ];

    // -------------------------------------------- DataGrid Columns -----------------------------------

    const columns = [

        {
            field: 'category_id',
            headerName: 'Category',
            width: 120,
            renderCell: (params) => (
                categoryData?.category?.find(
                    (v) => v?._id === params?.row?.category_id
                )?.name
            )
        },

        {
            field: 'course_id',
            headerName: 'Course',
            width: 150,
            renderCell: (params) => (
                data?.data?.find(
                    (v) => v?._id === params?.row?.course_id
                )?.name
            )
        },

        {
            field: 'section_id',
            headerName: 'Section',
            width: 150,
            renderCell: (params) => (
                sectionData?.section?.find(
                    (v) => v?._id === params?.row?.section_id
                )?.name
            )
        },

        {
            field: 'type',
            headerName: 'Type',
            width: 120
        },

        {
            field: 'name',
            headerName: 'Name',
            width: 150
        },

        {
            field: 'order',
            headerName: 'Order',
            width: 100
        },

        {
            field: 'description',
            headerName: 'Description',
            width: 200
        },

        {
            field: 'content_file',
            headerName: 'File',
            width: 160,
            renderCell: (params) => {

                if (!params?.row?.content_file) {
                    return null;
                }

                if (
                    typeof params?.row?.content_file === 'object'
                    && params?.row?.content_file instanceof File
                ) {
                    return (
                        <video
                            src={URL.createObjectURL(params?.row?.content_file)}
                            width="50px"
                            height="50px"

                        />


                    );
                }

                return (
                    <video
                        src={IMAGE_URL + params?.row?.content_file}
                        width="50px"
                        height="50px"

                    />
                );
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
                        onClick={() => deleteContentData(params?.row)}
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
        }

    ];

    // -------------------------------------------- Return -----------------------------------

    return (
        <Formik
            initialValues={
                Object.keys(rtkUpdate).length > 0
                    ? rtkUpdate
                    : {
                        category_id: "",
                        course_id: "",
                        section_id: "",
                        type: "",
                        name: "",
                        order: "",
                        description: "",
                        content_file: null
                    }
            }
            enableReinitialize={true}
            validationSchema={contentSchema}

            onSubmit={async (values, { resetForm }) => {

                console.log("Content Values:", values);

                if (Object.keys(rtkUpdate).length === 0) {

                    await addContentData(values);

                } else {

                    await updateContentData(values);
                }

                resetForm();
                handleClose();
            }}
        >

            {(fd) => (
                <>

                    {/* -------------------------------- Dialog -------------------------------- */}

                    <Button
                        variant="outlined"
                        onClick={handleClickOpen}
                        sx={{ mr: 2 }}
                    >
                        Add Content
                    </Button>

                    <Dialog
                        open={open}
                        onClose={handleClose}
                        fullWidth
                        maxWidth="sm"
                    >

                        <DialogTitle>
                            {
                                Object.keys(rtkUpdate).length > 0
                                    ? 'Edit Content'
                                    : 'Add Content'
                            }
                        </DialogTitle>

                        <DialogContent>

                            <Form
                                id="subscription-form"
                                encType="multipart/form-data"
                            >

                                <TextBox
                                    name="category_id"
                                    label="Category"
                                    select
                                    filterCourse={filterCourse}
                                    categoryData={categoryData?.category}
                                />

                                <TextBox
                                    name="course_id"
                                    label="Course"
                                    select
                                    categoryData={selectCou}
                                />

                                <TextBox
                                    name="section_id"
                                    label="Section"
                                    select
                                    categoryData={selectSec}
                                />

                                <TextBox
                                    name="type"
                                    Type={Type}
                                    type="text"
                                    select
                                    label="Type"
                                />

                                <TextBox
                                    name="name"
                                    type="text"
                                    label="Content"
                                />

                                <TextBox
                                    name="order"
                                    type="number"
                                    label="Order"
                                />

                                <TextBox
                                    name="description"
                                    type="text"
                                    label="Description"
                                />

                                <FileUpload
                                    name="content_file"
                                    type="file"
                                    multiple={false}
                                />

                            </Form>

                        </DialogContent>

                        <DialogActions>

                            <Button onClick={handleClose}>
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                form="subscription-form"
                            >
                                Submit
                            </Button>

                        </DialogActions>

                    </Dialog>

                    {/* -------------------------------- DataGrid -------------------------------- */}

                    <DataGrid
                        rows={contentData?.data || []}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 5
                                }
                            }
                        }}
                        pageSizeOptions={[5]}
                        checkboxSelection
                        getRowId={(row) => row._id}
                        disableRowSelectionOnClick
                    />

                </>
            )}

        </Formik>
    );
}

export default Content;