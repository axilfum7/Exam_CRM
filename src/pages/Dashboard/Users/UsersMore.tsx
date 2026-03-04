import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { GetById } from "../../../service"
import { QueryPATH } from "../../../components"
import { Button } from "antd"
import { ArrowLeftOutlined } from "@ant-design/icons"

const UsersMore = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [cookies] = useCookies(["token"])

  // Foydalanuvchini olish uchun 
  const { data: user = {}, isLoading } = GetById(id, cookies.token, QueryPATH.users, "/users")

  return (
    <div className="p-5">
      <div className="flex items-center gap-2 mb-5">
        <Button onClick={() => navigate(-1)} type="dashed" icon={<ArrowLeftOutlined />} />
        <h2 className="text-2xl font-bold">{isLoading ? "Loading..." : `${user.firstName} ${user.lastName}`}</h2>
      </div>

      <div className="flex flex-col gap-3 w-[50%] p-5 border border-slate-500 rounded-xl">
        <div>
          <strong>#ID:</strong> {user.id}
        </div>
        <div>
          <strong>Ism:</strong> {user.firstName}
        </div>
        <div>
          <strong>Familiya:</strong> {user.lastName}
        </div>
        <div>
          <strong>Email:</strong> {user.email}
        </div>
        <div>
          <strong>Telefon:</strong> {user.phone}
        </div>
      </div>
    </div>
  )
}

export default UsersMore