import { useState } from "react";

export default function Team() {
  const [team, setTeam] = useState(11);

  const handleAdd = () => {
    const newTeam = team + 1;
    setTeam(newTeam);
  };

  const handleRemove = () => {
    const newTeam = team - 1;
    setTeam(newTeam);
  };
  const teamStyle = {
    border: "2px solid blue",
    margin: "20px",
    padding: "20px",
  };

  return (
    <div style={teamStyle}>
      <h3>Team Member: {team}</h3>
      <button onClick={handleAdd}> Add Member</button>
      <button onClick={handleRemove}>Remove Member</button>
    </div>
  );
}
