import React from "react";
import "./index.css";
import "./MemberCard.css";
import MemberCard from "./MemberCard.jsx";

function App() {
  const teamMembers = [
    {
      name: "ICE",
      role: "Frontend Developer",
      avatar: "boy.jpg",
    },
    { name: "POOM", role: "Backend Developer", avatar: "boy.jpg" },
    { name: "FILM", role: "Frontend Developer", avatar: "boy.jpg" },
    { name: "MO", role: "UI/UX Designer", avatar: "boy.jpg" },
  ];
  return (
    <>
      <div className='topic'>
        <h1>CodeVerse Studio</h1>
      </div>
      <hr className="line-basic" />
      <div className="main-container">
        {teamMembers.map((m) => (
          <MemberCard key={m.name} {...m} />
        ))}
      </div>
    </>
  );
}

export default App;
