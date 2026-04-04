import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react"; // adicionamos apenas isso

function Tasks({ tasks, onTaskClick, onDeleteTask }) {
  const navigate = useNavigate();

  // controla animação quando vamos sair da página
  const [isLeaving, setIsLeaving] = useState(false);

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);

    // ativa animação antes de navegar
    setIsLeaving(true);

    // pequeno tempo para a animação acontecer
    setTimeout(() => {
      navigate(`/task?${query.toString()}`);
    }, 180);
  }

  return (
    <motion.ul
      layout
      className="space-y-4 p-6 bg-slate-200/40  rounded-md 
border border-white/35"
    >
      <AnimatePresence>
        {tasks.map((task) => (
          <motion.li
            key={task.id}
            layout
            // animação ao aparecer
            initial={{ opacity: 0, y: 8 }}
            // animação normal OU animação ao clicar em detalhes
            animate={
              isLeaving
                ? { opacity: 0, scale: 0.96 } // efeito ao sair da tela
                : { opacity: 1, y: 0, scale: 1 }
            }
            // animação quando deletar tarefa
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex gap-2"
          >
            <button
              onClick={() => onTaskClick(task.id)}
              className={`bg-[#3c0366] text-left w-full border border-purple-950 text-white p-2 rounded-md shadow-md ${
                task.isCompleted && "line-through"
              }`}
            >
              {task.title}
            </button>

            {/* botão de detalhes */}
            <Button onClick={() => onSeeDetailsClick(task)}>
              <ChevronRightIcon />
            </Button>

            {/* botão de deletar */}
            <Button onClick={() => onDeleteTask(task.id)}>
              <TrashIcon />
            </Button>
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}

export default Tasks;
