import { router } from "@/app/router";
import { RouterProvider } from "react-router-dom";
import { Providers } from "@/app/providers";

export default function App() {
  return (
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  );
}
