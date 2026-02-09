import { BrowserRouter, Routes, Route } from "react-router-dom";
import Ques1 from "./Components/Ques1.jsx";
import Ques2 from "./Components/Ques2.jsx";
import Ques3 from "./Components/Ques3.jsx";
import Navigator from "./Components/Navigator.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigator />} />
        <Route path="/Q1" element={<Ques1 />} />
        <Route path="/Q2" element={<Ques2 />} />
        <Route path="/Q3" element={<Ques3 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
