import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import React, { Suspense } from "react";

const HomepageScreen = React.lazy(() => import("remote_app/Homepage"));
const FortuneCookieScreen = React.lazy(
  () => import("remote_app/FortuneCookie")
);
const ExcuseGeneratorPage = React.lazy(
  () => import("remote_app/ExcuseGenerator")
);
const ExplainLikePage = React.lazy(() => import("remote_app/ExplainLike"));

const ComingSoonPage = React.lazy(() => import("remote_app/ComingSoon"));

const LoadingSpinner = () => (
  <div className="flex justify-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
  </div>
);

const withSuspense = (Component: React.FC) => (
  <Suspense fallback={<LoadingSpinner />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: withSuspense(HomepageScreen),
      },
      {
        path: "/fortune-cookie",
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <FortuneCookieScreen />
          </Suspense>
        ),
      },
      {
        path: "/excuse-generator",
        element: withSuspense(ExcuseGeneratorPage),
      },
      {
        path: "/explain-like",
        element: withSuspense(ExplainLikePage),
      },
      {
        path: "*",
        element: withSuspense(ComingSoonPage),
      },
    ],
  },
]);

export default router;
