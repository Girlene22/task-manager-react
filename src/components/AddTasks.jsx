import { useState } from "react";
import Input from "./Input";

function AddTasks({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <div
      className="space-y-4 p-6 bg-slate-200/40 backdrop-blur-sm rounded-md
      transition-all duration-200
      hover: border border-white/35
flex flex-col"
    >
      <Input
        type="text"
        placeholder="Digite o título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        type="text"
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          //verifica se a descrição e os títulos estão preenchidos
          if (!title.trim() || !description.trim()) {
            return alert("Preencha o título e  descrição da tarefa");
          }
          //adiciona tarefa no States
          onAddTaskSubmit(title, description);
          //Limpar os campos após adicionar a tarefa
          setTitle("");
          setDescription("");
        }}
        className="bg-[#0f001f] text-white px-4 py-2 rounded-md  hover:bg-purple-950
      transition-all duration-200
      hover:scale-[1.02]
      active:scale-[0.98] font-[Rajdhani] font-extrabold"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTasks;
