import { Outlet } from "react-router-dom";
import Header from "../components/Header";

// const LoadingSpinner = () => (
//   <div className="flex justify-center p-4">
//     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
//   </div>
// );

export const MainLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
};
