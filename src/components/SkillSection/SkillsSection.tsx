import { useState, type Dispatch, type SetStateAction } from "react";
import "../../styles/form.css";

type SkillsSectionProps = {
  skills: string[];
  setSkills: Dispatch<SetStateAction<string[]>>;
  error?: string;
};

const SkillsSection = ({ skills, setSkills, error }: SkillsSectionProps) => {
  const [skillsInput, setSkillsInput] = useState("");

  const addSkills = () => {
    if (skillsInput.trim() !== "") {
      setSkills([...skills, skillsInput.trim()]);
      setSkillsInput("");
    }
  };

  const deleteSkills = (index: number) => {
    setSkills((prev) => prev.filter((_, skillIndex) => skillIndex !== index));
  };

  return (
    <div className="list">
      <h4>Skills</h4>
      <input
        id="skills"
        name="skills"
        type="text"
        className="text"
        value={skillsInput}
        onChange={(e) => setSkillsInput(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      <button type="button" onClick={addSkills}>
        Add Skills
      </button>
      {skills.map((tag, index) => (
        <div className="list-card" key={`${tag}-${index}`}>
          <p>{tag}</p>
          <button
            className="delete-button"
            type="button"
            onClick={() => deleteSkills(index)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default SkillsSection;
