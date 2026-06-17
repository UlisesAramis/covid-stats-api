import { AiOutlineWarning } from "react-icons/ai";

export const ErrorMessage = () => {
  return (
    <div className=" bg-red-100 p-4 rounded shadow text-center flex flex-col justify-center items-center">
      <AiOutlineWarning size={40} className="text-red-600 mr-2" />
      <h1 className="text-red-600 font-light text-lg"  data-testid="error-message">
        There was a problem retrieving data from the API. Please try again
        later.
      </h1>
    </div>
  );
};
