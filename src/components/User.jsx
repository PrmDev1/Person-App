import boy from "../assets/boy.svg";
import girl from "../assets/girl.svg";
import { IoTrashBin } from "react-icons/io5";

function User({ item,deleteUser }) {
  return (
    <>
      <li
        key={item.id}
        style={{
          borderStyle: "solid",
          borderColor: item.gender === "male" ? "blue" : "pink",
        }}
      >
        <img src={item.gender === "male" ? boy : girl} width={50} height={50} />
        <p>{item.name}</p>
        <div className="control">
          <span onClick={() => deleteUser(item.id)}><IoTrashBin/></span>
        </div>
      </li>
    </>
  );
}

export default User;
