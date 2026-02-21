import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Features from "./pages/features/Features";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import SignUp from "./pages/sign-up/SignUp";
import SignIn from "./pages/sign-in/SignIn";
import PasswordReset from "./pages/password-reset/PasswordReset";
import Settings from "./pages/settings/Settings";
import Usecase from "./pages/usecase/Usecase";
import Chat from "../src/pages/chat/Chat";
import { ToastContainer } from "react-toastify";
import Test from "./pages/test/Test";

const App = () => {
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/features" element={<Features />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/usecase" element={<Usecase />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/SignUp" element={<SignUp />}></Route>
        <Route path="/SignIn" element={<SignIn />}></Route>
        <Route path="/reset" element={<PasswordReset />}></Route>
        <Route path="/chat" element={<Chat />}></Route>
        <Route path="/settings" element={<Settings />}></Route>
        <Route path="/test" element={<Test />}></Route>
      </Routes>
    </>
  );
};

export default App;
