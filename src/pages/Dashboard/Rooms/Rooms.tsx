import { Caption, CustomTable, QueryPATH } from "../../../components"
import { useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate } from "react-router-dom"
import { GetAll } from "../../../service"
import { debounce } from "../../../hooks"
import { Input } from "antd"

const Rooms = () => {
  const [cookies] = useCookies(["token"])
  const navigate = useNavigate()

  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 500)

  // Jadval ustunlari
  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Xona nomi", dataIndex: "name" },
  ]

  // functio agar kerak bosa qoshimcha formatlash uchun kere
  function returnFn(value: any) {
    value.name = value.name || " "
  }

  // API orqali room ismlarini olish uchun
  const { data: rooms = [], isPending } = GetAll(
    QueryPATH.rooms, [name], cookies.token, "/rooms", { name }, navigate, returnFn
  )

  return (
    <div className="p-5">
      <Caption title="Xonalar" count={rooms.length} />
      <div className="my-5 flex items-center gap-3">
        <Input onChange={(e) => setSearch(e.target.value)} placeholder="Qidirish..." allowClear size="large" className="w-1/3"/>
      </div>
      <CustomTable loading={isPending} columns={columns} data={rooms} />
    </div>
  )
}

export default Rooms