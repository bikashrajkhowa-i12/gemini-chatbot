import React, { Fragment, useState } from "react";
import "./App.css";
import { IoIosSend } from "react-icons/io";

function App() {
  const [prompt, setPrompt] = useState("");
  const [promptArray, setPromptArray] = useState([]);

  const onChangePrompt = (e) => {
    setPrompt(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onClickSend();
    }
  };

  const onClickSend = () => {
    if (prompt?.trim().length) {
      setPromptArray((prev) => [...prev, prompt]);
      setPrompt("");
    }
  };

  const displayPromptArray = () => {
    return promptArray?.length > 0 ? (
      promptArray.map((p) => {
        return (
          <div className="chat chat-end w-xl">
            <div className="chat-bubble chat-bubble-info">{p}</div>
          </div>
        );
      })
    ) : (
      <>nothing</>
    );
  };

  console.log("PromptArray: ", promptArray);

  return (
    <>
      <header className="sticky top-0 flex justify-center items-center">
        <h1 className="text-sky-500 font-bold text-5xl">Quip!</h1>
      </header>
      <main className="flex-1">
        <div className="h-screen w-7xl flex flex-col justify-center items-center gap-5 pb-[20rem]">
          <h1 className="text-gray-400 text-4xl">Welcome to Quip!</h1>
          <div className="flex flex-col justify-center items-start p-4 gap-6">
            <div className="chat chat-end w-xl">
              <div className="chat-bubble chat-bubble-info">
                Hi Quip! How you doing?
              </div>
            </div>
            <div className="chat chat-start w-xl">
              <div className="chat-bubble chat-bubble-neutral">
                I'm good! Hope you are doing great! Please feel free to type
                what are you into! :)
              </div>
            </div>
            <div className="chat chat-end w-xl">
              <div className="chat-bubble chat-bubble-info">
                Write a summary of recent green-movement summit 2025.
              </div>
            </div>
            {displayPromptArray()}
          </div>
          <div className="fixed bottom-5 flex justify-center items-center">
            <div className="relative space-x-2">
              <input
                type="text"
                value={prompt}
                controlled
                placeholder="Type here..."
                className="input w-xl rounded-lg line-clamp"
                onChange={onChangePrompt}
                onKeyDown={handleKeyDown}
              />
              {!prompt?.length && (
                <div className="absolute right-20 bottom-2 flex gap-2">
                  <kbd className="kbd kbd-md">⌘</kbd>
                  <IoIosSend size={22} />
                </div>
              )}
              <button
                className="btn bg-gradient-to-br from-indigo-500 to-sky-500"
                onClick={onClickSend}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
