import Tower from "./02_Tower";

export default function Castle({ question, answer, handleAnswer }) {
  return (
    <div className="flex flex-col justify-center items-center align-middle pt-10 bg-red-500 w-full">
      <div className="flex content-center align-middle justify-center">
        <h1>Castle</h1>
      </div>

      {/* Castle/ */}
      <Tower question={question} answer={answer} handleAnswer={handleAnswer} />
    </div>
  );
}
