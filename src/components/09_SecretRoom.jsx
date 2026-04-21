export default function SecretRoom({ question, answer, handleAnswer }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-gray-700 w-[90%]">
      <h1>Secret Room</h1>
      <p>
        Message from outside:{" "}
        <span>{question ? question : "Wating for message..."}</span>
      </p>
      <textarea
        value={answer}
        onChange={handleAnswer}
        className="bg-white text-black rounded px-2 py-1 "
        placeholder="Type your message  here"
      >
        {" "}
      </textarea>
      <p classname="text-green-300">
        Replay to the outside:{" "}
        <span>{answer ? answer : "Waiting for a reply..."}</span>
      </p>

      {/*/Chamber*/}
    </div>
  );
}
