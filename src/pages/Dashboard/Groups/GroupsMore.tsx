import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Delete, GetById } from "../../../service"
import { Caption, CustomTable, QueryPATH } from "../../../components"
import { Button, Modal } from "antd"
import { ArrowLeftOutlined, DeleteFilled, EditFilled } from "@ant-design/icons"

const GroupsMore = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [cookies] = useCookies(['token'])
    const [delModal, setDelModal] = useState<boolean>(false)
    const queryClient = useQueryClient()

    // Get Group by Id
    const { data: moreInfo = {}, isLoading } = GetById(id, cookies.token, QueryPATH.groupsMore, "/groups")
    
    // Delete Group
    const { mutate: DeleteGroup, isPending } = Delete(cookies.token, `/groups/${id}`, navigate, queryClient, QueryPATH.groups)

    // Students Table
    const column = [
        { title:"ID", dataIndex:"id" },
        { title:"Ismi", dataIndex:"firstName" },
        { title:"Familiya", dataIndex:"lastName" },
        { title:"Email", dataIndex:"email" },
        { title:"Telefon raqam", dataIndex:"phone" },
        { title:"Batafsil", dataIndex:"actions",
            render: (_: any, record: any) => (
                <span className="text-blue-500 cursor-pointer" onClick={() => navigate(`/students/${record.id}`)}>Ko'rish</span>
            )
        },
    ]

    return (
        <div className="p-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex gap-2 items-center">
                    <Button onClick={() => navigate(-1)} type="dashed" icon={<ArrowLeftOutlined />} />
                    <h2 className="font-bold text-[25px]">{isLoading ? "Loading..." : moreInfo.name}</h2>
                </div>
                <div className="flex gap-2">
                    <Button onClick={() => setDelModal(true)} className="bg-red-500!" type="primary" size="large" icon={<DeleteFilled />}></Button>
                    <Button onClick={() => navigate("update")} size="large" type="primary" icon={<EditFilled />}>Tahrirlash</Button>
                </div>
            </div>

            {/* Group Info */}
            <div className="flex justify-center gap-5 mt-5">
                <div className="w-[50%] space-y-3 p-5 rounded-xl border border-slate-500">
                    <div><strong>#ID:</strong> {id}</div>
                    <div><strong>Nomi:</strong> {moreInfo.name}</div>
                    <div><strong>Yo'nalish:</strong> {moreInfo?.stack?.name}</div>
                    <div><strong>Ustoz:</strong> {moreInfo?.teacher?.firstName} {moreInfo?.teacher?.lastName}</div>
                </div>
                <div className="w-[50%] space-y-3 p-5 rounded-xl border border-slate-500">
                    <div><strong>Boshlangan vaqt:</strong> {moreInfo.startDate}</div>
                    <div><strong>Tugash vaqt:</strong> {moreInfo.endDate}</div>
                </div>
            </div>

            {/* Modal ochirish*/}
            <Modal confirmLoading={isPending} onOk={() => DeleteGroup()} okText="O'chirish" cancelText="Bekor qilish" open={delModal} onCancel={() => setDelModal(false)} title="O'chirmoqchimisiz?" />

            {/* Students */}
            <div className="p-5 flex flex-col gap-5 bg-slate-300 rounded-xl mt-5">
                <Caption title={`${moreInfo.name} o'quvchilari`} count={moreInfo?.students?.length || 0} />
                <CustomTable loading={false} columns={column} data={moreInfo.students || []} />
            </div>
        </div>
    )
}

export default GroupsMore