import { Outlet } from "react-router-dom";
import Navbar from "../components/common/navbar";
import Footer from "../components/common/footer";
import Home from "../pages/home/Home";
import { store } from "../redux/store";
import { Provider } from "react-redux";

function MainLayout() {
  return (
    <>
   
      <Provider store={store}>
   {/* <Navbar /> */}
      <main
        style={{
          minHeight: "80vh",
          padding: "20px",
        }}
      >
        <Outlet />
      </main>

      <Footer />
      </Provider>
    </>
  );
}

export default MainLayout;