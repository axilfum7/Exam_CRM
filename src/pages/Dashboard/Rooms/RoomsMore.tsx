import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { GetById } from "../../../service"
import { QueryPATH } from "../../../components"
import { Button } from "antd"
import { ArrowLeftOutlined } from "@ant-design/icons"

const RoomsMore = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])

  const { data: room = {}, isLoading } = GetById(id, cookies.token, QueryPATH.rooms, "/rooms")

  return (
    <div className="p-5">
      <Button onClick={() => navigate(-1)} type="dashed" icon={<ArrowLeftOutlined />}>
        Orqaga
      </Button>

      <h2 className="text-2xl font-bold mt-5">
        {isLoading ? "Loading..." : room.name}
      </h2>

      <div className="mt-5 p-5 border border-slate-500 rounded-xl w-[50%]">
        <div>
          <strong>ID:</strong> {room.id}
        </div>
        <div>
          <strong>Xona nomi:</strong> {room.name}
        </div>
      </div>
    </div>
  )
}

export default RoomsMore