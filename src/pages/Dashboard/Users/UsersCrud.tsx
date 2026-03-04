import { useState, useEffect, type SubmitEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { Create, Update, GetById } from "../../../service"
import { QueryPATH } from "../../../components"
import { Button, Input } from "antd"
import { useQueryClient } from "@tanstack/react-query"

const UsersCrud = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const queryClient = useQueryClient()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  const { data: user = {} } =
    id ? GetById(id, cookies.token, QueryPATH.users, "/users") : {}

  useEffect(() => {
    if (user && id) {
      setFirstName(user.firstName)
      setLastName(user.lastName)
      setEmail(user.email)
      setPhone(user.phone)
    }
  }, [user])

  const { mutate: UserCreate, isPending: createLoading } = Create( cookies.token, "/users", navigate, queryClient, QueryPATH.users)

  const { mutate: UserUpdate, isPending: updateLoading } = Update( cookies.token, `/users/${id}`, navigate, queryClient, QueryPATH.users, QueryPATH.users)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = { firstName, lastName, email, phone }
    id ? UserUpdate(data) : UserCreate(data)
  }

  return (
    <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4 w-[50%]">
      <h1 className="text-2xl font-bold">
        {id ? "User tahrirlash" : "Yangi user qo'shish"}
      </h1>

      <Input value={firstName} onChange={(e)=>setFirstName(e.target.value)} placeholder="Ism" size="large"/>
      <Input value={lastName} onChange={(e)=>setLastName(e.target.value)} placeholder="Familiya" size="large"/>
      <Input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" size="large"/>
      <Input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Telefon" size="large"/>

      <Button htmlType="submit" type="primary" size="large" loading={id ? updateLoading : createLoading}>
        Saqlash
      </Button>
    </form>
  )
}

export default UsersCrud