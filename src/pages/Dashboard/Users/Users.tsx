import { useState } from "react"
import {  CustomTable, QueryPATH } from "../../../components"
import { GetAll } from "../../../service"
import { useCookies } from "react-cookie"
import { useNavigate } from "react-router-dom"
import { debounce } from "../../../hooks"
import { Input } from "antd"


const Users = () => {
  const [cookies] = useCookies(["token"])
  const navigate = useNavigate()

  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 1000)

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Ism", dataIndex: "firstName" },
    { title: "Familiya", dataIndex: "lastName" },
    { title: "Email", dataIndex: "email" },
    { title: "Telefon", dataIndex: "phone" },
  ]


  const { data: users = [], isPending } = GetAll(
    QueryPATH.users,         // API endpoint
    [name],                  // qidirish parametri
    cookies.token,
    "/users",                // navigatsiya uchun path
    { name },                // filter obj
    navigate,
  )

  return (
    <div className="p-5">
      <div className="flex items-center gap-5 my-5">
        <Input onChange={(e) => setSearch(e.target.value)} className="w-100!" size="large" allowClear placeholder="Foydalanuvchi qidirish..."/>
      </div>
      <CustomTable loading={isPending} columns={columns} data={users} />
    </div>
  )
}

export default Users