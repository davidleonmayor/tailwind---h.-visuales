import { Route, BrowserRouter, Routes as RoutesWrap } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import { ToastContainer } from "react-toastify";

export default function Router() {
  return (
    <BrowserRouter>
      <RoutesWrap>
        <Route element={<MainLayout />}>
          {/*  Main view*/}
          <Route path="/" element={<>Hello</>}></Route>
          <Route path="auth/login" element={<>Gays </>} />
        </Route>
      </RoutesWrap>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        draggablePercent={60}
      />
    </BrowserRouter>
  );
}
