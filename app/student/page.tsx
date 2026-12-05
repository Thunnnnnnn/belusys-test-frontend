'use client';

import { Alert, Breadcrumb, Button, Card, DatePicker, Input, Modal, notification, Select, Table } from "antd";
import { TableProps } from "antd";
import { useEffect, useState } from "react";
import { getStudents, getStudentById, createStudent, updateStudent, deleteStudent } from "../../service/student";
import { IStudent } from "../../model/student";
import { getGradeLevels } from "@/service/gradeLevel";
import { IGradeLevel } from "@/model/gradeLevel";
import { getPrefixes } from "@/service/prefix";
import { IPrefix } from "@/model/prefix";
import { IGender } from "@/model/gender";
import { getGenders } from "@/service/gender";
import dayjs from "dayjs";

export default function Student() {
    const [prefixOptions, setPrefixOptions] = useState<{ value: number, label: string }[]>([]);
    const [gradeLevelOptions, setGradeLevelOptions] = useState<{ value: number, label: string }[]>([]);
    const [genderOptions, setGenderOptions] = useState<{ value: number, label: string }[]>([]);
    const [dataSource, setDataSource] = useState<IStudent[]>([]);
    const [searchText, setSearchText] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [openCreate, setOpenCreate] = useState(false);
    const [api, contextHolder] = notification.useNotification();
    const [open, setOpen] = useState(false);
    const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
    const [deleteStudentValue, setDeleteStudentValue] = useState<{ id: number, student_code: string } | null>(null);
    const dateFormatList = ['DD/MM/YYYY', 'DD/MM/YY', 'DD-MM-YYYY', 'DD-MM-YY'];

    const openNotificationWithIcon = (type: 'success' | 'info' | 'warning' | 'error', title: string, description: string) => {
        api[type]({
            title: title,
            description: description,
        });
    };

    const getThaiYear = (year: number) => {
        return year + 543;
    };

    const resetInputValue = () => {
        setInputValue({
            id: 0,
            student_code: '',
            prefix_id: null,
            prefix: null,
            first_name: '',
            last_name: '',
            birth_date: '',
            gender_id: null,
            gender: null,
            grade_level_id: null,
            grade_level: null,
            created_at: '',
            updated_at: '',
            deleted_at: ''
        });
    }

    const [inputValue, setInputValue] = useState<IStudent>({
        id: 0,
        student_code: '',
        prefix_id: null,
        prefix: null,
        first_name: '',
        last_name: '',
        birth_date: '',
        gender_id: null,
        gender: null,
        grade_level_id: null,
        grade_level: null,
        created_at: '',
        updated_at: '',
        deleted_at: ''
    });

    const showEditModal = async (id: number) => {
        const res = await getStudentById(id.toString());
        if (res.status && res.data) {
            setInputValue(res.data);
        }
        setOpenEdit(true);
    };

    const showCreateModal = () => {
        resetInputValue();
        setOpenCreate(true);
    };

    const handleCreateOk = async () => {
        setLoading(true);
        const res = await createStudent({
            student_code: inputValue.student_code,
            prefix_id: inputValue.prefix_id!,
            first_name: inputValue.first_name,
            last_name: inputValue.last_name,
            birth_date: dayjs(inputValue.birth_date).format('YYYY-MM-DD'),
            gender_id: inputValue.gender_id!,
            grade_level_id: inputValue.grade_level_id!,
        });

        if (res.status) {
            setLoading(false);
            setOpenCreate(false);
            resetInputValue();

            openNotificationWithIcon('success', 'Student Created', 'The student has been successfully created.');

            const res = await getStudents('', 1, pageSize);
            if (res.status && res.data) {
                setDataSource(res.data.data);
                setTotal(res.data.total);
                setCurrentPage(1);
            }
        }
    };

    const handleEditOk = async () => {
        setLoading(true);
        const res = await updateStudent(inputValue.id.toString(), {
            student_code: inputValue.student_code,
            prefix_id: inputValue.prefix_id!,
            first_name: inputValue.first_name,
            last_name: inputValue.last_name,
            birth_date: dayjs(inputValue.birth_date!).format('YYYY-MM-DD'),
            gender_id: inputValue.gender_id!,
            grade_level_id: inputValue.grade_level_id!,
        });

        if (res.status) {
            setLoading(false);
            setOpenEdit(false);

            openNotificationWithIcon('success', 'Student Updated', 'The student has been successfully updated.');

            const res = await getStudents('', 1, pageSize);
            if (res.status && res.data) {
                setDataSource(res.data.data);
                setTotal(res.data.total);
                setCurrentPage(1);
            }
        }
    };

    const handleCreateCancel = () => {
        resetInputValue();
        setOpenCreate(false);
    };

    const handleEditCancel = () => {
        resetInputValue();
        setOpenEdit(false);
    };

    const handleDeleteOk = async () => {
        setConfirmDeleteLoading(true);

        const res = await deleteStudent(deleteStudentValue!.id.toString()!);
        if (res.status) {
            setOpen(false);
            setConfirmDeleteLoading(false);
            openNotificationWithIcon('success', 'Student Deleted', `The student ${deleteStudentValue?.student_code} has been successfully deleted.`);

            const res = await getStudents('', 1, pageSize);
            if (res.status && res.data) {
                setDataSource(res.data.data);
                setTotal(res.data.total);
                setCurrentPage(1);
            }
        } else {
            setConfirmDeleteLoading(false);
        }
    };

    const handleDeleteCancel = () => {
        console.log('Clicked cancel button');
        setOpen(false);
    };

    const showDeleteconfirm = () => {
        setOpen(true);
    };

    const columns = [
        {
            title: 'Student Code',
            dataIndex: 'student_code',
            key: 'student_code',
        },
        {
            title: 'Student Name',
            key: 'student_name',
            render: (student: IStudent | null) => student ? `${student.first_name} ${student.last_name}` : '-',
        },
        {
            title: 'Level',
            key: 'level',
            render: (student: IStudent | null) =>
                student ? `${student.grade_level?.full_name}` : '-',
        },
        {
            title: '',
            dataIndex: 'actions',
            key: 'actions',
            render: (_: any, record: IStudent) => (
                <>
                    <Button type="link" onClick={() => showEditModal(record.id)}>Edit</Button>

                    <Button color="danger" variant="link" onClick={() => { setDeleteStudentValue({ id: record.id, student_code: record.student_code }); showDeleteconfirm(); }}>Delete</Button>

                </>
            )
        }
    ];

    const onSearch = () => {
        setCurrentPage(1);
        setSubmittedSearch(searchText);
    };

    useEffect(() => {
        let active = true;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await getStudents(submittedSearch, currentPage, pageSize);
                if (!active) return;
                if (!res.status || !res.data) {
                    throw new Error(res.message || "Failed to fetch students");
                }
                setDataSource(res.data.data);
                setTotal(res.data.total);
            } catch (error: unknown) {
                if (!active) return;
                console.error("Failed to fetch students:", error);
                setDataSource([]);
                setError(error instanceof Error ? error.message : "Failed to fetch students");
            } finally {
                if (active) setLoading(false);
            }
        };

        void fetchData();
        return () => { active = false; };
    }, [submittedSearch, currentPage, pageSize]);

    useEffect(() => {
        const fetchData = async () => {
            const gradeLevels = await getGradeLevels();
            const prefix = await getPrefixes();
            const genders = await getGenders();
            setGradeLevelOptions(gradeLevels.data?.map((gradeLevel: IGradeLevel) => ({ value: gradeLevel.id, label: gradeLevel.name })) || []);
            setPrefixOptions(prefix.data?.map((prefix: IPrefix) => ({ value: prefix.id, label: prefix.name })) || []);
            setGenderOptions(genders.data?.map((gender: IGender) => ({ value: gender.id, label: gender.name })) || []);
        };

        fetchData().catch((error: unknown) => {
            console.error("Failed to fetch grade levels:", error);
        });
    }, []);

    const onTableChange: TableProps<IStudent>["onChange"] = (pagination) => {
        const nextPageSize = pagination.pageSize ?? pageSize;
        setCurrentPage(nextPageSize === pageSize ? pagination.current ?? 1 : 1);
        setPageSize(nextPageSize);
    };


    return (
        <main className="page-shell">

            <section className="breadcrumb-section">
                <div className="py-6">
                    <Breadcrumb
                        items={[
                            {
                                href: '/',
                                title: 'Home',
                            },
                            {
                                title: 'Student',
                            },
                        ]}
                    />
                </div>
            </section>

            <section className="content-section">
                <Card key='content' variant={'borderless'} >
                    <div className="flex justify-between items-center">
                        <span className="text-2xl mb-4 block">Student</span>
                        <div className="flex space-x-2">
                            <Input
                                placeholder="search..."
                                onChange={(e) => setSearchText(e.target.value)}
                                value={searchText}
                            />
                            <Button onClick={onSearch} className='ms-2'>search</Button>
                            <Button type="primary" onClick={showCreateModal}>Add</Button>
                        </div>
                    </div>

                    {error && <Alert type="error" title={error} showIcon />}
                    <Table
                        dataSource={dataSource}
                        columns={columns}
                        rowKey="id"
                        loading={loading}
                        onChange={onTableChange}
                        pagination={{ current: currentPage, pageSize, total, showSizeChanger: true }}
                    />
                </Card>
            </section>

            <Modal
                open={openEdit}
                title="Edit Student"
                onOk={handleEditOk}
                onCancel={handleEditCancel}
                footer={[
                    <Button key="back" onClick={handleEditCancel}>
                        Close
                    </Button>,
                    <Button key="submit" type="primary" loading={loading} onClick={handleEditOk}>
                        Save
                    </Button>,
                ]}
            >
                <div className="flex flex-col gap-4 py-4">
                    <div className="flex flex-col">
                        <label className="mb-2">Prefix</label>
                        <Select
                            options={prefixOptions}
                            value={inputValue.prefix_id}
                            onChange={(value) => setInputValue({ ...inputValue, prefix_id: value })}
                            placeholder="Select prefix"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">First Name</label>
                        <Input
                            placeholder="Enter first name"
                            value={inputValue.first_name}
                            onChange={(e) => setInputValue({ ...inputValue, first_name: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Last Name</label>
                        <Input
                            placeholder="Enter last name"
                            value={inputValue.last_name}
                            onChange={(e) => setInputValue({ ...inputValue, last_name: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Student Number</label>
                        <Input
                            placeholder="Enter student number"
                            value={inputValue.student_code}
                            onChange={(e) => setInputValue({ ...inputValue, student_code: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Grade Level</label>
                        <Select
                            options={gradeLevelOptions}
                            value={inputValue.grade_level_id}
                            onChange={(value) => setInputValue({ ...inputValue, grade_level_id: value })}
                            placeholder="Select grade level"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Gender</label>
                        <Select
                            options={genderOptions}
                            value={inputValue.gender_id}
                            onChange={(value) => setInputValue({ ...inputValue, gender_id: value })}
                            placeholder="Select gender"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Date of Birth</label>
                        <DatePicker
                            defaultValue={dayjs(dayjs(inputValue.birth_date), 'DD/MM/YYYY')}
                            format={dateFormatList}
                            onChange={(_, dateString) => setInputValue({ ...inputValue, birth_date: dateString })}
                            placeholder="Select Date of Birth"
                        />
                    </div>
                </div>
            </Modal>

            <Modal
                open={openCreate}
                title="Create Student"
                onOk={handleCreateOk}
                onCancel={handleCreateCancel}
                footer={[
                    <Button key="back" onClick={handleCreateCancel}>
                        Close
                    </Button>,
                    <Button key="submit" type="primary" loading={loading} onClick={handleCreateOk}>
                        Save
                    </Button>,
                ]}
            >
                <div className="flex flex-col gap-4 py-4">
                    <div className="flex flex-col">
                        <label className="mb-2">Prefix</label>
                        <Select
                            options={prefixOptions}
                            value={inputValue.prefix_id}
                            onChange={(value) => setInputValue({ ...inputValue, prefix_id: value })}
                            placeholder="Select prefix"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">First Name</label>
                        <Input
                            placeholder="Enter first name"
                            value={inputValue.first_name}
                            onChange={(e) => setInputValue({ ...inputValue, first_name: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Last Name</label>
                        <Input
                            placeholder="Enter last name"
                            value={inputValue.last_name}
                            onChange={(e) => setInputValue({ ...inputValue, last_name: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Student Number</label>
                        <Input
                            placeholder="Enter student number"
                            value={inputValue.student_code}
                            onChange={(e) => setInputValue({ ...inputValue, student_code: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Grade Level</label>
                        <Select
                            options={gradeLevelOptions}
                            value={inputValue.grade_level_id}
                            onChange={(value) => setInputValue({ ...inputValue, grade_level_id: value })}
                            placeholder="Select Grade Level"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Gender</label>
                        <Select
                            options={genderOptions}
                            value={inputValue.gender_id}
                            onChange={(value) => setInputValue({ ...inputValue, gender_id: value })}
                            placeholder="Select Gender"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Date of Birth</label>
                        <DatePicker
                            defaultValue={inputValue.birth_date ? dayjs(dayjs(inputValue.birth_date), 'DD/MM/YYYY') : undefined}
                            format={dateFormatList}
                            onChange={(_, dateString) => setInputValue({ ...inputValue, birth_date: dateString })}
                            placeholder="Select Date of Birth"
                        />
                    </div>
                </div>
            </Modal>
            <Modal
                title="Delete Student"
                open={open}
                onOk={handleDeleteOk}
                okButtonProps={{ loading: confirmDeleteLoading }}
                onCancel={handleDeleteCancel}
                footer={[
                    <Button key="back" onClick={handleDeleteCancel}>
                        Close
                    </Button>,
                    <Button key="submit" type="primary" danger loading={confirmDeleteLoading} onClick={handleDeleteOk}>
                        Delete
                    </Button>,
                ]}
            >
                <p>Are you sure you want to delete this student {deleteStudentValue?.student_code}?</p>
            </Modal>
            {contextHolder}
        </main>
    );
}