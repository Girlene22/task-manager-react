import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="min-h-screen w-screen bg-purple-900 flex justify-center pt-10">
      <div className="w-125 space-y-4">
        <div className="flex items-center relative">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 text-slate-100"
          >
            <ChevronLeftIcon />
          </button>

          <Title>Detalhes da Tarefa</Title>
        </div>

        <div className="bg-slate-200 p-4 rounded-md text-center ">
          <h2 className="text-xl font-bold text-slate-700 ">{title}</h2>

          <p className="text-slate-600 ">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
