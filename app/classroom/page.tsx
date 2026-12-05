'use client';

import { Alert, Breadcrumb, Button, Card, Input, Modal, notification, Select, Table } from "antd";
import { TableProps } from "antd";
import { useEffect, useState } from "react";
import { getClassrooms, getClassroomById, createClassroom, updateClassroom, deleteClassroom } from "../../service/classroom";
import { IClassroom } from "../../model/classrooms";
import { ITeacher } from "@/model/teacher";
import { getGradeLevels } from "@/service/gradeLevel";
import { IGradeLevel } from "@/model/gradeLevel";
import { getTeachers } from "@/service/teacher";

export default function Classroom() {
    const [teacherOptions, setTeacherOptions] = useState<{ value: number, label: string }[]>([]);
    const [gradeLevelOptions, setGradeLevelOptions] = useState<{ value: number, label: string }[]>([]);
    const [dataSource, setDataSource] = useState<IClassroom[]>([]);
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
    const [deleteRoom, setDeleteRoom] = useState<{ id: number, room_name: string } | null>(null);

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
            room_no: '',
            room_name: '',
            academic_year: getThaiYear(new Date().getFullYear()),
            grade_level_id: null,
            grade_level: null,
            homeroom_teacher_id: null,
            homeroom_teacher: null,
            created_at: '',
            updated_at: '',
            deleted_at: null,
        });
    }

    const [inputValue, setInputValue] = useState<IClassroom>({
        id: 0,
        room_no: '',
        room_name: '',
        academic_year: getThaiYear(new Date().getFullYear()),
        grade_level_id: 0,
        grade_level: null,
        homeroom_teacher_id: null,
        homeroom_teacher: null,
        created_at: '',
        updated_at: '',
        deleted_at: null,
    });

    const showEditModal = async (id: number) => {
        const res = await getClassroomById(id.toString());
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
        const res = await createClassroom({
            room_no: inputValue.room_no,
            room_name: inputValue.room_name,
            academic_year: inputValue.academic_year,
            grade_level_id: inputValue.grade_level_id!,
            homeroom_teacher_id: inputValue.homeroom_teacher_id!,
        });

        if (res.status) {
            setLoading(false);
            setOpenCreate(false);
            resetInputValue();

            openNotificationWithIcon('success', 'Classroom Created', 'The classroom has been successfully created.');

            const res = await getClassrooms('', 1, pageSize);
            if (res.status && res.data) {
                setDataSource(res.data.data);
                setTotal(res.data.total);
                setCurrentPage(1);
            }
        }
    };

    const handleEditOk = async () => {
        setLoading(true);
        const res = await updateClassroom(inputValue.id.toString(), {
            room_no: inputValue.room_no,
            room_name: inputValue.room_name,
            academic_year: inputValue.academic_year,
            grade_level_id: inputValue.grade_level_id!,
            homeroom_teacher_id: inputValue.homeroom_teacher_id!,
        });

        if (res.status) {
            setLoading(false);
            setOpenEdit(false);

            openNotificationWithIcon('success', 'Classroom Updated', 'The classroom has been successfully updated.');

            const res = await getClassrooms('', 1, pageSize);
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

        const res = await deleteClassroom(deleteRoom?.id.toString()!);
        if (res.status) {
            setOpen(false);
            setConfirmDeleteLoading(false);
            openNotificationWithIcon('success', 'Classroom Deleted', `The classroom ${deleteRoom?.room_name} has been successfully deleted.`);

            const res = await getClassrooms('', 1, pageSize);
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
            title: 'Room No',
            dataIndex: 'room_no',
            key: 'room_no',
        },
        {
            title: 'Room Name',
            dataIndex: 'room_name',
            key: 'room_name',
        },
        {
            title: 'Academic Year',
            dataIndex: 'academic_year',
            key: 'academic_year',
        },
        {
            title: 'Homeroom Teacher',
            dataIndex: 'homeroom_teacher',
            key: 'homeroom_teacher',
            render: (teacher: ITeacher | null) =>
                teacher ? `${teacher.first_name} ${teacher.last_name}` : '-',
        },
        {
            title: '',
            dataIndex: 'actions',
            key: 'actions',
            render: (_: any, record: IClassroom) => (
                <>
                    <Button type="link" onClick={() => showEditModal(record.id)}>Edit</Button>

                    <Button color="danger" variant="link" onClick={() => { setDeleteRoom({ id: record.id, room_name: record.room_name }); showDeleteconfirm(); }}>Delete</Button>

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
                const res = await getClassrooms(submittedSearch, currentPage, pageSize);
                if (!active) return;
                if (!res.status || !res.data) {
                    throw new Error(res.message || "Failed to fetch classrooms");
                }
                setDataSource(res.data.data);
                setTotal(res.data.total);
            } catch (error: unknown) {
                if (!active) return;
                console.error("Failed to fetch classrooms:", error);
                setDataSource([]);
                setError(error instanceof Error ? error.message : "Failed to fetch classrooms");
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
            const teachers = await getTeachers();
            setGradeLevelOptions(gradeLevels.data?.map((gradeLevel: IGradeLevel) => ({ value: gradeLevel.id, label: gradeLevel.name })) || []);
            setTeacherOptions(teachers.data?.map((teacher: ITeacher) => ({ value: teacher.id, label: `${teacher.first_name} ${teacher.last_name}` })) || []);
        };

        fetchData().catch((error: unknown) => {
            console.error("Failed to fetch grade levels:", error);
        });
    }, []);

    const onTableChange: TableProps<IClassroom>["onChange"] = (pagination) => {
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
                                title: 'Classroom',
                            },
                        ]}
                    />
                </div>
            </section>

            <section className="content-section">
                <Card key='content' variant={'borderless'} >
                    <div className="flex justify-between items-center">
                        <span className="text-2xl mb-4 block">Classroom</span>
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
                title="Edit Classroom"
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
                        <label className="mb-2">Classroom Number</label>
                        <Input
                            placeholder="Enter classroom number"
                            value={inputValue.room_no}
                            onChange={(e) => setInputValue({ ...inputValue, room_no: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Classroom Name</label>
                        <Input
                            placeholder="Enter classroom name"
                            value={inputValue.room_name}
                            onChange={(e) => setInputValue({ ...inputValue, room_name: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Academic Year</label>
                        <Input
                            placeholder="Enter academic year"
                            value={inputValue.academic_year}
                            onChange={(e) => setInputValue({ ...inputValue, academic_year: Number(e.target.value) })}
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
                        <label className="mb-2">Homeroom Teacher</label>
                        <Select
                            options={teacherOptions}
                            value={inputValue.homeroom_teacher_id}
                            onChange={(value) => setInputValue({ ...inputValue, homeroom_teacher_id: value })}
                            placeholder="Select homeroom teacher"
                        />
                    </div>
                </div>
            </Modal>

            <Modal
                open={openCreate}
                title="Create Classroom"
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
                        <label className="mb-2">Classroom Number</label>
                        <Input
                            placeholder="Enter classroom number"
                            value={inputValue.room_no}
                            onChange={(e) => setInputValue({ ...inputValue, room_no: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Classroom Name</label>
                        <Input
                            placeholder="Enter classroom name"
                            value={inputValue.room_name}
                            onChange={(e) => setInputValue({ ...inputValue, room_name: e.target.value })}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Academic Year</label>
                        <Input
                            placeholder="Enter academic year"
                            value={inputValue.academic_year}
                            onChange={(e) => setInputValue({ ...inputValue, academic_year: Number(e.target.value) })}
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
                        <label className="mb-2">Homeroom Teacher</label>
                        <Select
                            options={teacherOptions}
                            value={inputValue.homeroom_teacher_id}
                            onChange={(value) => setInputValue({ ...inputValue, homeroom_teacher_id: value })}
                            placeholder="Select homeroom teacher"
                        />
                    </div>
                </div>
            </Modal>
            <Modal
                title="Delete Classroom"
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
                <p>Are you sure you want to delete this classroom {deleteRoom?.room_name}?</p>
            </Modal>
            {contextHolder}
        </main>
    );
}