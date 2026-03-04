import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Delete, GetById } from "../../../service"
import { Caption, CustomTable, QueryPATH } from "../../../components"
import { Button, Modal } from "antd"
import { ArrowLeftOutlined, DeleteFilled, EditFilled } from "@ant-design/icons"

const StudentsMore = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [cookies] = useCookies(["token"])
  const [delModal, setDelModal] = useState(false)
  const queryClient = useQueryClient()

  // Student Get By Id
  const { data: moreInfo = {}, isLoading } = GetById(id, cookies.token, QueryPATH.studentsMore, "/students")

  // Delete
  const { mutate: DeleteStudent, isPending } = Delete(cookies.token, `/students/${id}`, navigate, queryClient, QueryPATH.students)

  // Student Guruhlar Table
  const groupColumn = [
    { title: "ID", dataIndex: "id" },
    { title: "Nomi", dataIndex: "name" },
    { title: "Holat", dataIndex: "status" },
    {
      title: "Batafsil",
      dataIndex: "action",
      render: (_: any, record: any) => (
        <span className="text-blue-500 cursor-pointer" onClick={() => navigate(`/groups/${record.id}`)}>
          Ko'rish
        </span>
      ),
    },
  ]

  return (
    <div className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <Button onClick={() => navigate(-1)} type="dashed" icon={<ArrowLeftOutlined />} />
          <h2 className="font-bold text-[25px]">
            {isLoading ? "Loading..." : `${moreInfo.firstName} ${moreInfo.lastName}`}
          </h2>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setDelModal(true)} className="bg-red-500!" type="primary" size="large" icon={<DeleteFilled />} />
          <Button onClick={() => navigate("update")} size="large" type="primary" icon={<EditFilled />}>
            Tahrirlash
          </Button>
        </div>
      </div>

      {/* Student Info */}
      <div className="flex justify-center gap-5 mt-5">
        <div className="w-[50%] space-y-3 p-5 rounded-xl border border-slate-500">
          <div><strong>Telefon:</strong> {moreInfo.phone}</div>
          <div><strong>Email:</strong> {moreInfo.email}</div>
          <div><strong>Yo'nalish:</strong> {moreInfo?.stack?.name}</div>
          <div><strong>Ustoz:</strong> {moreInfo?.teacher ? `${moreInfo.teacher.firstName} ${moreInfo.teacher.lastName}` : "➖"}</div>
        </div>
      </div>

      <Modal confirmLoading={isPending} onOk={() => DeleteStudent()} okText="O'chirish" cancelText="Bekor qilish" open={delModal} onCancel={() => setDelModal(false)} title="O'chirmoqchimisiz?" />

      {/* Student Guruhlari */}
      <div className="p-5 flex flex-col gap-5 bg-slate-300 rounded-xl mt-5">
        <Caption title="Guruhlari" count={moreInfo?.groups?.length} />
        <CustomTable loading={false} columns={groupColumn} data={moreInfo?.groups || []} />
      </div>
    </div>
  )
}

export default StudentsMore