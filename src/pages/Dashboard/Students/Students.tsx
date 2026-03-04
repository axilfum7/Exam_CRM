import { Input } from "antd"
import { Caption, CustomSelect, CustomTable, QueryPATH } from "../../../components"
import { useState, type FC } from "react"
import { GetAll } from "../../../service"
import { useCookies } from "react-cookie"
import { useNavigate } from "react-router-dom"
import { debounce } from "../../../hooks"

interface StudentType {
  title: string
}

const Students: FC<StudentType> = ({ title }) => {
  const [cookies] = useCookies(["token"])
  const navigate = useNavigate()

  const columns = [
    { title: "ID", dataIndex: "key" },
    { title: "Ism", dataIndex: "firstName" },
    { title: "Familiya", dataIndex: "lastName" },
    { title: "Telefon", dataIndex: "phone" },
    { title: "Yonalish", dataIndex: "stackName" },
    { title: "Ustoz", dataIndex: "teacherName" },
    { title: "Batafsil", dataIndex: "action" },
  ]

  function returnFn(value: any) {
    value.stackName = value.stack ? value.stack.name : " "
    value.teacherName = value.teacher ? `${value.teacher.firstName} ${value.teacher.lastName}` : " "
    value.action = (
      <span className="text-blue-500 cursor-pointer" onClick={() => navigate(`${value.id}`)}>
        Ko'rish
      </span>
    )
  }

  // Search
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 1000)

  // Stack Filter
  const [stackId, setStackId] = useState<number | null>(null)
  // Teacher Filter
  const [teacherId, setTeacherId] = useState<number | null>(null)

  const { data: students = [], isPending } = GetAll( QueryPATH.students, [name, stackId, teacherId], cookies.token, "/students", { name, stackId, teacherId }, navigate, returnFn)

  return (
    <div className="p-5">
      <Caption title={title} count={students.length} />
      <div className="flex items-center gap-5 my-5">
        <Input onChange={(e) => setSearch(e.target.value)} className="w-100!" size="large" allowClear placeholder="Qidirish..."/>
        <CustomSelect placeholder="Yo'nalish tanlang" URL="/stacks" queryKey={QueryPATH.stacks} setValue={setStackId} value={stackId}/>
        <CustomSelect placeholder="Ustoz tanlang" URL="/teachers" queryKey={QueryPATH.teachers} setValue={setTeacherId} value={teacherId} params={{ stackId }}/>
      </div>
      <CustomTable loading={isPending} columns={columns} data={students} />
    </div>
  )
}

export default Students