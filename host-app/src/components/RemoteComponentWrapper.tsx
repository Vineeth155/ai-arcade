import React, { Suspense } from "react";
import Header from "./Header";

const HomepageScreen = React.lazy(() => import("remote_app/Homepage"));

const LoadingSpinner = () => (
  <div className="flex justify-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
  </div>
);

export const RemoteComponentWrapper = () => {
  return (
    <div className="p-4">
      <Header />
      <div className="mt-4">
        <Suspense fallback={<LoadingSpinner />}>
          <HomepageScreen />
        </Suspense>
      </div>
    </div>
  );
};
