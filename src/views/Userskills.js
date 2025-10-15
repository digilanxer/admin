import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Select, Button } from "antd";
import MyContext from "MyContext";

function Userskills({ user }) {
  const { endPointUrl, Token } = useContext(MyContext);
  const [show, setShow] = useState(true);
  const [skillmaster, setSkillmaster] = useState([]);
  const [selected, setSelected] = useState(user.Skills ? user.Skills.split(",") : []);

  const filteredOptions = skillmaster.filter((o) => !selected.includes(o));

  const handleSkillsMaster = async () => {
    const { data } = await axios.post(endPointUrl + "/Admin/getallskills", {
      Token,
    });
    let skillsArray = data.data.map((item) => item.Name);
    setSkillmaster(skillsArray);
  };

  const updateSkills = async (selectedSkills) => {
    await axios.post(endPointUrl + "/updateuserProfile", {
      Skills: selectedSkills.join(","),
      id: user.id,
      Token,
    });
    setSkillmaster(selectedSkills);
    setShow(false);
  };

  useEffect(() => {
    handleSkillsMaster();
  }, [user]);

  return (
    <>
      {show ? (
        <>
          <Select
            mode="multiple"
            placeholder="Add Your Skills Here"
            value={selected}
            onChange={setSelected}
            style={{ width: "100%" }}
            options={filteredOptions.map((item) => ({
              value: item,
              label: item,
            }))}
          />
          <Button
            type="primary"
            style={{ margin: "10px 0" }}
            onClick={() => {
              updateSkills(selected);
              setShow(false);
            }}
          >
            ADD
          </Button>
        </>
      ) : (
        <div>
          {selected.map((item) => (
            <strong key={item}>{item}</strong>
           
          ))}
        </div>
      )}
      {!show && (
        <Button
          type="primary"
          style={{ margin: "10px 0" }}
          onClick={() => {
            setShow(true);
          }}
        >
          EDIT
        </Button>
      )}
    </>
  );
}

export default Userskills;
