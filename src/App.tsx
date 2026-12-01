import { AppProviders } from "@/app/providers/AppProviders"
import { AppRouter } from "@/app/router/AppRouter"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "sweetalert2/dist/sweetalert2.min.css"

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
      <ToastContainer
        position="top-right"
        autoClose={4500}
        closeOnClick
        draggable
        newestOnTop
        pauseOnFocusLoss
        pauseOnHover
        theme="colored"
      />
    </AppProviders>
  )
}
