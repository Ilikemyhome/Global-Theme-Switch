import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function DiscoSwitch() {

    const { disco, toggleDisco } = useContext(ThemeContext);

    return (
        <button
        onClick={toggleDisco}
        style={{
            
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: disco ? "#ff00cc" : "#333",
            color: "white",
            fontWeight: "bold",
            marginTop: "20px"
        }}
        >
        {disco ? "🪩 DISCO ON" : "🪩 DISCO OFF"}
        </button>
    );
}
