import "./AddForm.css";
import { useState } from "react";
function AddForm({data, setData}) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("ชาย");

  //const {data, setData} = props; --- IGNORE ---

  function saveData(e) {
    e.preventDefault(); // ป้องกันการรีเฟรชหน้า
    const person ={
      id:Math.floor(Math.random() * 1000), //id: data.length + 1,
      name: name,
      gender: gender
    }
    console.log(person);
    setData([...data, person]); //คงข้อมูลเดิม กระจายข้อมูลเดิมก่อน + ข้อมูลใหม่
    setName(""); //รีเซ็ตช่องกรอกชื่อให้ว่างหลังบันทึก
    setGender("male"); //รีเซ็ตค่าเพศเป็นชายหลังบันทึก
  }

  
  return (
    <section className="container">
      <form onSubmit={saveData}>
        <label>ชื่อประชากร</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="male">ชาย</option>
          <option value="female">หญิง</option>
        </select>
        <button type="submit" className="btn-save" disabled={name.trim() === ""}>Save</button> 
      </form>
    </section>
  ); //ข้อมูลยังมีค่าว่างจะไม่สามารถกดปุ่มได้
}

export default AddForm;
