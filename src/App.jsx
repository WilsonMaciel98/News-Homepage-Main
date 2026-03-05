import "./App.css";
import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import Section from "./components/Section.jsx";
import Sidebar from "./components/Sidebar.jsx";

function App() {
  return (
    <div className="bg-slate-50 h-auto flex justify-center items-center flex-col px-[5%] py-18 md:px-[12%] gap-12">
      <Header />
      <div className="md:grid md:grid-cols-3 grid-cols-1 flex flex-col w-full gap-8 ">
        <Main />
        <Sidebar />
        <Section />
      </div>
    </div>
  );
}

export default App;
