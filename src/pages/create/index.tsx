import { useState } from "react";
import { addProject } from "../../store/features/projectSlice";
import { useAppDispatch } from "../../store/hooks/hooks";
import { redirect, useNavigate } from "react-router-dom";

export function Create() {
  const [boardInfo, setBoardInfo] = useState({
    boardTitle: "",
    boardDescription: "",
    setBoardInfo: () => {},
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleForm = (event: React.SyntheticEvent) => {
    event.preventDefault();

    if (
      boardInfo.boardTitle.trim() &&
      boardInfo.boardDescription.trim()
    ) {
      dispatch(
        addProject({
          name: boardInfo.boardTitle,
          description: boardInfo.boardDescription,
        }),
      );

      navigate(`/${boardInfo.boardTitle.trim()}`);
    }
  };

  const updateForm = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const currentElement = event.currentTarget;
    const name = currentElement.name;
    const content = currentElement.value;

    switch (name) {
      case "board_name":
        setBoardInfo({
          ...boardInfo,
          boardTitle: content,
        });
        break;
      case "board_description":
        setBoardInfo({
          ...boardInfo,
          boardDescription: content,
        });
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg--color-4 min-h-screen text-black dark:bg--color-1 dark:text-white p-12">
      <h2 className="mb-6">Create new board</h2>
      <form onSubmit={handleForm} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4 items-center">
            <label htmlFor="board_name">Board name:</label>
            <input
              type="text"
              id="board_name"
              name="board_name"
              className=" border px-2 py-0.5 rounded-2xl"
              value={boardInfo.boardTitle}
              onChange={updateForm}
            />
          </div>

          <div className="flex gap-4 items-start">
            <label htmlFor="board_description">
              Board description:
            </label>
            <textarea
              id="board_description"
              name="board_description"
              className="resize-none border px-2 py-0.5 rounded-2xl h-24 w-full"
              value={boardInfo.boardDescription}
              onChange={updateForm}
            ></textarea>
          </div>
        </div>

        <button
          className="w-fit cursor-pointer bg-amber-800 text-white rounded-4xl px-4 py-0.5"
          type="submit"
        >
          Save
        </button>
      </form>
    </div>
  );
}
