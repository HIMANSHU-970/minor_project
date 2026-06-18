import React from "react";

function DictionaryCard({ data, playAudio }) {
  if (!data) return null;

  return (
    <div className="word-card">
      <div className="top">
        <div>
          <h2>{data.word}</h2>
          {data.phonetic && <p>{data.phonetic}</p>}
        </div>

        <button
          className="audio-btn"
          onClick={playAudio}
        >
          🔊
        </button>
      </div>

      {data.meanings.map((meaning, index) => (
        <div
          className="meaning-box"
          key={index}
        >
          <h3>{meaning.partOfSpeech}</h3>

          {meaning.definitions.map((def, i) => (
            <div key={i}>
              <p>
                • {def.definition}
              </p>

              {def.example && (
                <p className="example">
                  Example: {def.example}
                </p>
              )}
            </div>
          ))}

          {meaning.synonyms.length > 0 && (
            <>
              <h4>Synonyms</h4>

              <div className="tags">
                {meaning.synonyms
                  .slice(0, 8)
                  .map((item, i) => (
                    <span key={i}>
                      {item}
                    </span>
                  ))}
              </div>
            </>
          )}

          {meaning.antonyms.length > 0 && (
            <>
              <h4>Antonyms</h4>

              <div className="tags">
                {meaning.antonyms
                  .slice(0, 8)
                  .map((item, i) => (
                    <span key={i}>
                      {item}
                    </span>
                  ))}
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default DictionaryCard;