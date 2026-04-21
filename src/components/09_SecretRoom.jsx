export default function SecretRoom({ question }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-gray-700 w-[90%]">
      <h1>Secret Room</h1>
      <p>
        Message from outside
        <span>{question ? question : "Wating for message..."}</span>
      </p>
      <textarea
        className="bg-white text-black rounded px-2 py-1 "
        placeholder="Type your message  here"
      >
        {" "}
      </textarea>
      <p></p>

      {/*/Chamber*/}
    </div>
  );
}
