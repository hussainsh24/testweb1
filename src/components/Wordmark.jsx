import { WORDS } from "../data/wordmark.js";
import "../styles/wordmark.css";
import Letter from "./Letter.jsx";

export default function Wordmark({ reduced }) {
  let index = 0;

  return (
    <h1 className="lockup-title">
      <span className="sr-only">IEEE TECHITHON 2027</span>
      <span className="words" aria-hidden="true">
        {WORDS.map((word) => (
          <span className="word" key={word.id}>
            {word.letters.map((letter) => {
              const letterIndex = index;
              index += 1;
              return (
                <Letter
                  key={`${word.id}-${letter.char}-${letterIndex}`}
                  index={letterIndex}
                  reduced={reduced}
                  {...letter}
                />
              );
            })}
          </span>
        ))}
      </span>
    </h1>
  );
}
