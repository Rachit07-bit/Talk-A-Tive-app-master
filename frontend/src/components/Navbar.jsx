import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { ChartArea, LogOut, MessageCircleDashedIcon, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <div className="navbar bg-base-100 shadow-md fixed top-0 z-50 px-4">
      <div className="flex-1">
        <Link to="/" className=" btn-ghost normal-case text-xl flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary inline" />
          Talk-A-Tive
        </Link>
      </div>

      <div className="flex-none flex items-center gap-2">
        {authUser && (
          <>
            <Link to="/" className="btn btn-sm btn-outline gap-2 ml-2">
              <MessageCircleDashedIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Chats</span>
            </Link>
            <Link to="/profile" className="btn btn-sm btn-outline gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </Link>
          </>
        )}

        <Link to="/settings" className="btn btn-sm btn-outline gap-2 ml-2">
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">Settings</span>
        </Link>


        {authUser && (
          <>
            <button onClick={logout} className="btn btn-sm btn-error gap-2">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </>
        )}
      </div>
     
    </div>
  );
};

export default Navbar;