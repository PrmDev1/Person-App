import Header from "./components/Header.jsx";
import PersonList from "./components/PersonList.jsx";
import AddForm from "./components/AddForm.jsx";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([
    { id: 1, name: "Poramet", gender: "male" },
    { id: 2, name: "Somchai", gender: "male" },
    { id: 3, name: "Somsri", gender: "female" },
    { id: 4, name: "Anchalee", gender: "female" },
  ]);

  const [theme, setTheme] = useState(localStorage.getItem("mode") || "light");

  function deleteUser(id) {
    //3
    const newData = data.filter((user) => user.id !== id); //array ใหม่
    setData(newData); //คงข้อมูลไว้ ที่ไม่ตรงกับ id ที่ส่งมา
  }

  useEffect(() => {
    console.log("App component mounted");
  }); //รันทุกครั้งที่มีการเรนเดอร์

  useEffect(() => {
    console.log("Rendered App component"); 
  }, []); //รันครั้งเดียวตอนเริมต้น

  useEffect(() => {
    localStorage.setItem("mode",theme)
  }, [theme]); //รันทุกครั้งที่ data เปลี่ยนแปลง การเพิ่ม หรือลบ ใน data

  return (
    <>
      <div className={theme}>
        <div className="App">
          <Header title="PersonApp" theme={theme} setTheme={setTheme} />
          <main>
            <AddForm data={data} setData={setData} />
            <PersonList data={data} deleteUser={deleteUser} />
          </main>
        </div>
      </div>
    </>
  );
}
export default App;
