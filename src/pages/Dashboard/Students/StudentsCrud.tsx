import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState, type SubmitEvent } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Create, GetById, Update } from "../../../service"
import { CustomSelect, QueryPATH } from "../../../components"
import { Button, Input } from "antd"

const StudentsCrud = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const queryClient = useQueryClient()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [stackId, setStackId] = useState<number | null>(null)
  const [teacherId, setTeacherId] = useState<number | null>(null)

  // Create & Update
  const { mutate: StudentCreate, isPending: createLoading } = Create(cookies.token, "/students", navigate, queryClient, QueryPATH.students)
  const { mutate: StudentUpdate, isPending: updateLoading } = Update(cookies.token, `/students/${id}`, navigate, queryClient, QueryPATH.studentsMore, QueryPATH.students)

  // Get By Id
  const { data: moreInfo = {} } = id ? GetById(id, cookies.token, QueryPATH.studentsMore, "/students") : {}
  useEffect(() => {
    if (moreInfo && id) {
      setFirstName(moreInfo.firstName)
      setLastName(moreInfo.lastName)
      setPhone(moreInfo.phone)
      setEmail(moreInfo.email)
      setStackId(moreInfo.stackId)
      setTeacherId(moreInfo.teacherId)
    }
  }, [moreInfo])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = { firstName, lastName, phone, email, stackId, teacherId }
    id ? StudentUpdate(data) : StudentCreate(data)
  }

  return (
    <form onSubmit={handleSubmit} className="p-5">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-[25px]">Student {id ? "tahrirlash" : "qo'shish"}</h1>
        <Button loading={id ? updateLoading : createLoading} htmlType="submit" size="large" type="primary">Saqlash</Button>
      </div>

      <div className="flex items-center justify-center gap-5 m-5">
        <div className="w-[50%] flex flex-col gap-3">
          <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Ism" size="large" allowClear />
          <Input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Familiya" size="large" allowClear />
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon" size="large" allowClear />
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" size="large" allowClear />
        </div>

        <div className="w-[50%] flex flex-col gap-3">
          <CustomSelect placeholder="Yo'nalish tanlang" URL="/stacks" queryKey={QueryPATH.stacks} setValue={setStackId} value={stackId} />
          <CustomSelect placeholder="Ustoz tanlang" URL="/teachers" queryKey={QueryPATH.teachers} setValue={setTeacherId} value={teacherId} params={{ stackId }} />
        </div>
      </div>
    </form>
  )
}

export default StudentsCrud