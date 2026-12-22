import { Outlet } from "react-router";
import AdminNavigationMenu from "../Dashboard/NavigationMenu/AdminNavigationMenu";
import { useContext, useState } from "react";
import UserNavigationMenu from "../Dashboard/NavigationMenu/UserNavigationMenu";
import AdminTopBar from "../Dashboard/elements/AdminTopBar";
import UserTopBar from "../Dashboard/elements/UserTopBar";
import { AuthContext } from "../../Context/AuthProvider";
import { useEffect } from "react";

function DashboardLayout() {
  const { userData } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log(userData);

    if (userData) {
      setLoading(false);
    }
  }, [userData]);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary">
        <div className="flex flex-col items-center gap-5">
          <div className="size-10 rounded-full border-5 border-white/10 border-t-cta-primary animate-spin" />

          <div className="text-center space-y-2">
            <p className="font-poppins font-medium text-text-primary">
              Preparing your dashboard
            </p>

            <p className="font-poppins text-sm text-text-secondary">
              Please wait while we get everything ready...
            </p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="relative flex h-screen animate-fadeIn">
      {userData.role === "admin" ? (
        <AdminNavigationMenu />
      ) : (
        <UserNavigationMenu />
      )}
      <main className="max-lg:ml-55 max-md:ml-0 w-full overflow-auto hide-scroll">
        {userData.role === "admin" ? (
          <AdminTopBar loading={loading} />
        ) : (
          <UserTopBar loading={loading} />
        )}

        <section className="px-5 max-lg:ml-0 max-md:mr-0 ml-60 py-5">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default DashboardLayout;
