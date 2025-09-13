import { useState } from "react";
import { toast } from "react-toastify";

export default function ButtonSwitch() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div>
      <button
        disabled={isChecked}
        className={isChecked ? "opacity-25 cursor-not-allowed" : ""}
        onClick={() => {
          if (!isChecked) {
            toast.success("Botón habilitado");
          }
        }}
      >
        Button
      </button>
      <input
        type="checkbox"
        id="topping"
        name="topping"
        value="Paneer"
        checked={isChecked}
        onChange={() => setIsChecked(!isChecked)}
      />
      <label>{isChecked ? "Habilitar boton" : "Desabilitar boton"}</label>
    </div>
  );
}
