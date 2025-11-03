import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SearchIndex from "./pages/Search/Index";
import SearchDetail from "./pages/Search/Detail";
import SearchEdit from "./pages/Search/Edit";
import Members from "./pages/Member/Index";
import MemberDetail from "./pages/Member/Detail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<SearchIndex />} />
        <Route path="/detail" element={<SearchDetail />} />
        <Route path="/add" element={<SearchEdit />} />
        <Route path="/members" element={<Members />} />
        <Route path="/members/detail" element={<MemberDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
