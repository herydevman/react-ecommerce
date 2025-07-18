import { Man, PowerOff } from "@mui/icons-material";
import { useAuth } from "../../context/AuthContext";
export function UserParameter() {
  const { logout } = useAuth()

  return (
    <ul className="bg-white text-purple-800 border border-purple-800 overflow-hidden text-sm w-full">
        <li className="whitespace-nowrap p-2 flex items-center gap-6 cursor-pointer hover:bg-purple-200 w-full"><Man /> Profil</li>
        <li className="whitespace-nowrap p-2 flex items-center gap-6 cursor-pointer hover:bg-purple-200 w-full" onClick={logout}><PowerOff /> disconnect</li>
    </ul>
  )
}

