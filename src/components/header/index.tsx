import { GiNotebook } from "react-icons/gi";
import { GoProjectRoadmap } from "react-icons/go";

interface HeaderProps {
  classNames?: string;
}

export function Header({ classNames }: HeaderProps) {
  return (
    <div className={`${classNames}`}>
      <div className="flex items-center gap-1 p-4">
        <GiNotebook size={42} />
        <h2 className="text-4xl font-bold">Note Tracker</h2>
      </div>

      <div className="mt-12">
        <div className="p-4">
          <p>ALL BOARDS (8)</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="px-4 py-2 rounded-r-4xl bg-none hover:bg-4 cursor-pointer flex items-center gap-2">
            <GoProjectRoadmap size={20} />
            <p className="text-xl">Platform Lounch</p>
          </div>

          <div className="px-4 py-2 rounded-r-4xl bg-none hover:bg-4 cursor-pointer flex items-center gap-2">
            <GoProjectRoadmap size={20} />
            <p className="text-xl">Platform Lounch</p>
          </div>

          <div className="px-4 py-2 rounded-r-4xl bg-none hover:bg-4 cursor-pointer flex items-center gap-2">
            <GoProjectRoadmap size={20} />
            <p className="text-xl">Platform Lounch</p>
          </div>
        </div>

        <div className="mt-6 px-4 py-2 rounded-r-4xl bg-none hover:bg-4 cursor-pointer flex items-center gap-2">
          <GoProjectRoadmap size={20} />
          <p className="text-xl">+Create New Board</p>
        </div>
      </div>
    </div>
  );
}
