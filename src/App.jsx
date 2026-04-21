import { useState } from "react";
import Castle from "./components/Castle";
import Chamber from "./components/Chamber";

export default function App() {
  //Creating state Varable
  const [question, setQuestion] = useState("");
  const handleQuestion = (event) => {
    console.log(event);
    setQuestion(event.target.value);
  };
  return (
    <div className="pb-80 py-10 gap-y-4 flex flex-col justify-center items-center min-h-screen bg-gray-800 text-white">
      <p>
        Message for JSD12:
        <span className="text-yellow-300">
          {/* question or waiting for message */}
        </span>
      </p>
      <textarea
        value={question}
        onChange={handleQuestion}
        className="bg-white text-black rounded px-2 py-1 "
        placeholder="Type your message  here"
      />
      <p>
        reply form secret room :
        <span className="text-yellow-300">
          {/* answer or waiting for reply */}
        </span>
        {question}
      </p>
      <Castle />
    </div>
  );
}
