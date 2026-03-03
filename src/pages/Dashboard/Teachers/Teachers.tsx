import { Input } from "antd"
import { Caption, CustomSelect, CustomTable, QueryPATH } from "../../../components"
import { useState, type FC } from "react"
import { GetAll } from "../../../service"
import { useCookies } from "react-cookie"
import { useNavigate } from "react-router-dom"
import { debounce } from "../../../hooks"

interface TeacherType {
  title: string
  stackPropId?: number | null
}

const Teachers: FC<TeacherType> = ({ title, stackPropId }) => {
  const [cookies] = useCookies(["token"])
  const navigate = useNavigate()

  const columns = [
    { title: "ID", dataIndex: "key" },
    { title: "Ism", dataIndex: "firstName" },
    { title: "Familiya", dataIndex: "lastName" },
    { title: "Telefon", dataIndex: "phone" },
    { title: "Yo'nalish", dataIndex: "stackName" },
    { title: "Ustoz haqida", dataIndex: "action" },
  ]

  function returnFn(value: any) {
    value.stackName = value.stack ? value.stack.name : "➖"
    value.action = (
      <span className="text-blue-500 cursor-pointer" onClick={() => navigate(`${value.id}`)} > Ko'rish</span>
    )
  }

  // Search
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 1000)

  // Stack Filter
  const [stackId, setStackId] = useState<number | null>(
    stackPropId ? stackPropId : null
  )

  const { data: teachers = [], isPending } = GetAll( QueryPATH.teachers, [name, stackId], cookies.token, "/teachers", { name, stackId }, navigate, returnFn
  )

  return (
    <div className="p-5">
      <Caption title={title} count={teachers.length} />

      <div className="flex items-center gap-5 my-5">
        <Input onChange={(e) => setSearch(e.target.value)} className="w-100!" size="large" allowClear placeholder="Qidirish..."/>

        <CustomSelect disabled={stackPropId ? true : false} placeholder="Yo'nalish tanlang" URL="/stacks" queryKey={QueryPATH.stacks} setValue={setStackId} value={stackId}/>
      </div>

      <CustomTable loading={isPending} columns={columns} data={teachers} />
    </div>
  )
}

export default Teachers