import React, { Suspense } from "react";
import DashbooardPage from "./page";
import { BarLoader } from "react-spinners";
const DashbooardLayout = () => {
  return (
    <div className="px-5">
      <h1 className="text-6xl font-bold gradient-title mb-5">Dashbooard</h1>
      {/* DashbooardLayout page */}
      <Suspense
        fallback={<BarLoader className="mt-4" width={"100%"} color="#9333ea" />}
      >
        <DashbooardPage />
      </Suspense>
    </div>
  );
};

export default DashbooardLayout;
