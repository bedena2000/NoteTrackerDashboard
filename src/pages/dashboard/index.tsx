import { useAppSelector } from "../../store/hooks/hooks";
import { Link } from "react-router-dom";
import { Project } from "../../components/project";

function ProductsEmpty() {
  return (
    <div className="text-black dark:text-white flex flex-col justify-center items-center gap-4">
      <p className="text-4xl w-3/4 text-center">
        You haven't created any projects yet, create it
      </p>
      <Link
        className="bg-amber-800 text-white rounded-4xl px-4 py-0.5"
        to="/create"
      >
        Create
      </Link>
    </div>
  );
}

export function Dashboard() {
  const projects = useAppSelector((state) => state.projects);
  console.log(projects);

  return (
    <div className="text-black bg--color-4 dark:bg--color-1 dark:text-white ">
      <div className="min-h-screen flex items-center justify-center">
        {projects.length > 0 ? <Project /> : <ProductsEmpty />}
      </div>
    </div>
  );
}
