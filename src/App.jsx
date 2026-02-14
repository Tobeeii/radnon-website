import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Homepage/Navbar";
import Section1 from "./components/Homepage/Section1";
import Section2 from "./components/Homepage/Section2";
import Section3 from "./components/Homepage/Section3";
import Section4 from "./components/Homepage/Section4";
import Section5 from "./components/Homepage/Section5";
import Section6 from "./components/Homepage/Section6";
import Loginpage from "./components/Login/Loginpage";
import Createaccountpage from "./components/Createaccount/Createaccountpage";

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Section1 />
            <Section2 />
            <Section3 />
            <Section4 />
            <Section5 />
            <Section6 />
          </>
        }
      />

      <Route path="/login" element={<Loginpage />}/>
      <Route path="/createaccount" element={<Createaccountpage />}/>
    </Routes>
  );
};

export default App;
