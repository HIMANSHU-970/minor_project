import React, { useState, useEffect } from "react";
import "../css/Dictionary.css";

function Dictionary() {
  const [word, setWord] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("dictionaryHistory")) || [];
    setHistory(saved);
  }, []);

  const searchWord = async () => {
    if (!word.trim()) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );

      const result = await res.json();

      if (result.title === "No Definitions Found") {
        setData(null);
        alert("Word not found");
      } else {
        setData(result[0]);

        const newHistory = [
          word,
          ...history.filter((h) => h !== word),
        ].slice(0, 10);

        setHistory(newHistory);

        localStorage.setItem(
          "dictionaryHistory",
          JSON.stringify(newHistory)
        );
      }
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const playAudio = () => {
    if (!data) return;

    const phonetic = data.phonetics.find(
      (p) => p.audio
    );

    if (phonetic) {
      new Audio(phonetic.audio).play();
    }
  };

return (
  <div className="dictionary-page">
    <h1>📖 Dictionary</h1>

    <p className="subtitle">
      Explore word meanings, pronunciations,
      synonyms and examples.
    </p>

    <div className="search-box">
      <input
        autoFocus
        type="text"
        placeholder="🔍 Search any word..."
        value={word}
        onChange={(e) =>
          setWord(e.target.value)
        }
        onKeyDown={(e) =>
          e.key === "Enter" && searchWord()
        }
      />

      <button onClick={searchWord}>
        Search
      </button>
    </div>

    {loading && (
      <div className="loading">
        <div className="loader"></div>
        <p>Searching...</p>
      </div>
    )}

    {!loading &&
      !data &&
      history.length === 0 && (
        <div className="empty-state">
          <h2>📚 Dictionary App</h2>

          <p>
            Search any English word to get
            meanings, examples, synonyms and
            pronunciation.
          </p>
        </div>
      )}

    {data && (
      <div className="word-card">
        <div className="top">
          <div>
            <h2>{data.word}</h2>

            {data.phonetic && (
              <p>{data.phonetic}</p>
            )}

            <small>
              {data.meanings.length} meanings
              found
            </small>
          </div>

          <button
            onClick={playAudio}
            className="audio-btn"
          >
            🔊 Listen
          </button>
        </div>

        {data.meanings.map(
          (meaning, index) => (
            <div
              key={index}
              className="meaning-box"
            >
              <h3>
                {meaning.partOfSpeech}
              </h3>

              {meaning.definitions.map(
                (d, i) => (
                  <div
                    key={i}
                    className="definition"
                  >
                    <p>
                      • {d.definition}
                    </p>

                    {d.example && (
                      <p className="example">
                        Example: {d.example}
                      </p>
                    )}
                  </div>
                )
              )}

              {meaning.synonyms.length >
                0 && (
                <>
                  <h4>Synonyms</h4>

                  <div className="tags">
                    {meaning.synonyms
                      .slice(0, 8)
                      .map((s, i) => (
                        <span key={i}>
                          {s}
                        </span>
                      ))}
                  </div>
                </>
              )}

              {meaning.antonyms.length >
                0 && (
                <>
                  <h4>Antonyms</h4>

                  <div className="tags">
                    {meaning.antonyms
                      .slice(0, 8)
                      .map((a, i) => (
                        <span key={i}>
                          {a}
                        </span>
                      ))}
                  </div>
                </>
              )}
            </div>
          )
        )}
      </div>
    )}

    {history.length > 0 && (
      <div className="history">
        <div className="history-top">
          <h2>Recent Searches</h2>

          <button
            className="clear-btn"
            onClick={() => {
              setHistory([]);
              localStorage.removeItem(
                "dictionaryHistory"
              );
            }}
          >
            Clear
          </button>
        </div>

        <div className="tags">
          {history.map((item, i) => (
            <span
              key={i}
              onClick={() => {
                setWord(item);

                setTimeout(() => {
                  document
                    .querySelector(
                      "input"
                    )
                    ?.focus();
                }, 100);
              }}
              style={{
                cursor: "pointer",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    )}
  </div>
);

      
}

export default Dictionary;