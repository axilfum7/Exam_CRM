import { useState, type SubmitEvent, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { Create, Update, GetById } from "../../../service"
import { QueryPATH } from "../../../components"
import { Button, Input } from "antd"
import { PlusCircleOutlined } from "@ant-design/icons"
import { useQueryClient } from "@tanstack/react-query"

const RoomsCrud = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const [name, setName] = useState("")

  const queryClient = useQueryClient() // <-- Shu yerda qo'shildi

  // Get room by id for edit
  const { data: room = {} } = id ? GetById(id, cookies.token, QueryPATH.rooms, "/rooms") : {}

  useEffect(() => {
    if (room && id) setName(room.name)}, [room])

  // Create va Update ga queryClient uzatilayapti
  const { mutate: RoomCreate, isPending: createLoading } = Create( cookies.token, "/rooms", navigate, queryClient, QueryPATH.rooms)
  const { mutate: RoomUpdate, isPending: updateLoading } = Update( cookies.token, `/rooms/${id}`, navigate, queryClient, QueryPATH.rooms, QueryPATH.rooms)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = { name }
    id ? RoomUpdate(data) : RoomCreate(data)
  }

  return (
    <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-5 w-[50%]">
      <h1 className="text-2xl font-bold">{id ? "Xonani tahrirlash" : "Yangi xona qo'shish"}</h1>
      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Xona nomi" size="large" />
      <Button htmlType="submit" type="primary" icon={<PlusCircleOutlined />} size="large" loading={id ? updateLoading : createLoading} > 
        Saqlash
      </Button>
    </form>
  )
}

export default RoomsCrud