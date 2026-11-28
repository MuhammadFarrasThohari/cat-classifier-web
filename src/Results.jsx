import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BoxWrapper from "./BoxWrapper";

const BREEDS = ["British Short Hair", "Munchkin", "Persian", "Other"];

const Results = ({ onFeedback }) => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("idle"); // idle | wrong | done
  const [correctBreed, setCorrectBreed] = useState(BREEDS[0]);

  const sendFeedback = (payload) => {
    // TODO: send to backend for continuous training
    // fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    onFeedback?.(payload);
    setStatus("done");
  };

  return (
    <BoxWrapper>
      <div className="items-center flex flex-col gap-4">
        <div className="size-48 bg-gray-400" id="cat-picture"></div>

        <div>
          <h2 className="text-2xl">Your cat is a</h2>
          <p>British Short Hair (83%)</p>
          <p className="text-xl opacity-60">Munchkin (8%)</p>
          <p className="text-xl opacity-50">Persian (7%)</p>
        </div>

        {status === "idle" && (
          <>
            <p>Is this result correct?</p>
            <div className="flex w-full gap-2  justify-between text-center">
              <button
                onClick={() => sendFeedback({ isCorrect: true })}
                className="bg-[#44A194] px-3 py-1 rounded-xl transition duration-200 hover:bg-[#3a8a7e] hover:scale-105 active:scale-95 cursor-pointer"
              >
                Yes, correct
              </button>
              <button
                onClick={() => setStatus("wrong")}
                className="bg-[#ac3939] px-3 py-1 rounded-xl transition duration-200 hover:bg-[#932f2f] hover:scale-105 active:scale-95 cursor-pointer"
              >
                No, it's wrong
              </button>
            </div>
          </>
        )}

        {status === "wrong" && (
          <div className="flex flex-col items-center gap-3">
            <p>Oops! What breed is your cat?</p>
            <select
              value={correctBreed}
              onChange={(e) => setCorrectBreed(e.target.value)}
              className="rounded-lg px-2 py-1 text-black"
            >
              {BREEDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <div className="flex gap-3">
              <button
                onClick={() => setStatus("idle")}
                className="px-3 py-1 rounded-xl border border-gray-400 transition duration-200 hover:bg-gray-500/20 cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={() => sendFeedback({ isCorrect: false, correctBreed })}
                className="bg-[#44A194] px-3 py-1 rounded-xl transition duration-200 hover:bg-[#3a8a7e] hover:scale-105 active:scale-95 cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        {status === "done" && (
          <>
            <p className="text-[#44A194]">Thanks for your feedback! 🐱</p>
            <button
              onClick={() => navigate("/")}
              className="px-4 py-1 rounded-xl border border-gray-400 transition duration-200 hover:bg-gray-500/20 hover:scale-105 active:scale-95 cursor-pointer"
            >
              ← Back to home
            </button>
          </>
        )}
      </div>
    </BoxWrapper>
  );
};

export default Results;
