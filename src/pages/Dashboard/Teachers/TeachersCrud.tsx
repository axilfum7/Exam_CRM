import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useState, type SubmitEvent } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Create, GetById, Update } from "../../../service"
import { CustomSelect, QueryPATH } from "../../../components"
import { Button, Input } from "antd"
import { PlusCircleOutlined } from "@ant-design/icons"

const TeachersCrud = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const queryClient = useQueryClient()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [stackId, setStackId] = useState<number | null>(null)

  const { mutate: TeacherCreate, isPending: createLoading } =
    Create(cookies.token, "/teachers", navigate, queryClient, QueryPATH.teachers)

  const { mutate: TeacherUpdate, isPending: updateLoading }= Update( cookies.token, `/teachers/${id}`, navigate, queryClient, QueryPATH.teachersMore, QueryPATH.teachers)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
     const data = { firstName, lastName, phone, email, stackId }
    id ? TeacherUpdate(data) : TeacherCreate(data)
  }

  const { data: moreInfo = {} } = id? GetById(id, cookies.token, QueryPATH.teachersMore, "/teachers"): {}

  useEffect(() => {
    if (moreInfo && id) {
      setFirstName(moreInfo.firstName)
      setLastName(moreInfo.lastName)
      setPhone(moreInfo.phone)
      setEmail(moreInfo.email)
      setStackId(moreInfo.stackId)
    }
  }, [moreInfo])

  return (
    <form onSubmit={handleSubmit} className="p-5">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-[25px]"> Ustoz {id ? "tahrirlash" : "qo'shish"}</h1>
        <Button loading={id ? updateLoading : createLoading} htmlType="submit" icon={<PlusCircleOutlined />} size="large" type="primary">
          Saqlash
        </Button>
      </div>

      <div className="flex gap-5 mt-5">
        <Input placeholder="Ism" value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
        <Input placeholder="Familiya" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
      </div>

      <div className="flex gap-5 mt-5">
        <Input placeholder="Telefon" value={phone} onChange={(e) => setPhone(e.target.value)}/>
        <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
      </div>

      <div className="mt-5">
        <CustomSelect placeholder="Yo'nalish tanlang" URL="/stacks" queryKey={QueryPATH.stacks} setValue={setStackId} value={stackId}/>
      </div>
    </form>
  )
}

export default TeachersCrud