import { useEffect, useState } from "react";
import { ChatInput } from "./components/ChatInput";
import { Chatbot } from "supersimpledev";
import ChatMessages from "./components/ChatMessages";
import RobotProfileImage from "../src/assets/robot.png";
import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState(
    JSON.parse(localStorage.getItem("messages")) || []
  );

  useEffect(() => {
    Chatbot.addResponses({
      goodbye: "Goodbye. Have a great day!",
      hey: "Hi, How can I help you today?",
      "give me a unique id": function () {
        return `Sure! Here is a unique ID : ${crypto.randomUUID()}`;
      },
    });
  }, []);

  const title = `${chatMessages.length} Messages`;

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
    <>
      <link rel="icon" type="image/svg+xml" href={RobotProfileImage} />
      <title>{title}</title>
      <div className="app-container">
        {chatMessages.length === 0 && (
          <p className="welcoming-para">
            Welcome to the chatbot project! Send a message using textbox below.
          </p>
        )}
        <ChatMessages chatMessages={chatMessages} />
        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />
      </div>
    </>
  );
}

export default App;
