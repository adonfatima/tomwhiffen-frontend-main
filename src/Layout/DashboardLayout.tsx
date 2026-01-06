import NavbarDashboard from "@/common/NavbarDashboard";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div>
      <div>
        <div className="mb-20">
          {/* <NavbarAdminDashboard /> */}
          <NavbarDashboard />
        </div>
        <main>
          <Outlet />
        </main>
        {/* <Footer /> */}
      </div>
    </div>
  );
}
