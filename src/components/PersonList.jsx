import { useState } from "react";
import "./PersonList.css";
import User from "./User.jsx";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

function PersonList({ data, deleteUser }) {
  const name = "Poramet";
  const [age, setAge] = useState(20);

  // function add() {
  //   setAge(age + 1);
  // }

  // function subtract() {
  //   setAge(age - 1);
  // }

  // function reset() {
  //   setAge(20);
  // }

  const [show, setShow] = useState(true);

  const myStyle = {
    color: "red",
    fontSize: "30px",
  };

  return (
    <div className="container">
      <div className="header">
        {/* <h2 style={{color:"blue",fontSize:"30px"}}>จำนวนประชากร: {data.length} ราย</h2> */}
        <h2 style={myStyle}>จำนวนประชากร: {data.length} ราย</h2>
        <span onClick={() => setShow(!show)}>{show ? <FaRegEyeSlash size={30 }/> : <FaRegEye size={30}/> } </span>
      </div>

      <ul>
        {show &&
          data.map((item) => (
            <User key={item.id} item={item} deleteUser={deleteUser} />
          ))}
      </ul>
      <div className="person-info">
        <h1>สวัสดีครับคุณ {name}</h1>
        <h2>อายุ: {age} ปี</h2>
        <button onClick={() => setAge(age + 1)}>เพิ่มอายุ</button>
        <button onClick={() => setAge(age - 1)}>ลดอายุ</button>
        <button onClick={() => setAge(20)}>รีเซ็ตอายุ</button>
      </div>
    </div>
  );
}

export default PersonList;
