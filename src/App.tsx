
import { useMemo, useRef, useState } from "react";
import "./App.css";

type VillainId =
  | "scar"
  | "ursula"
  | "hades"
  | "maleficent"
  | "cruella";

type Answer = {
  text: string;
  villain: VillainId;
};

type Question = {
  prompt: string;
  answers: Answer[];
};

type Villain = {
  id: VillainId;
  name: string;
  title: string;
  description: string;
  quote: string;
  portrait: string;
  accent: string;
};

const villains: Villain[] = [
  {
    id: "scar",
    name: "SCAR",
    title: "The Dramatic Mastermind",
    description:
      "You are always three steps ahead. You read the room, spot every weakness and rarely make a move without knowing exactly how the story ends. You don't need to be the loudest person in the room to command it.",
    quote: "I'm surrounded by idiots.",
    portrait: "/images/scar.jpg",
    accent: "#E9B66F",
  },
  {
    id: "ursula",
    name: "URSULA",
    title: "The Charming Manipulator",
    description:
      "You know the power of a perfectly timed compliment. Persuasive, confident and impossible to underestimate, you can turn almost any conversation into an opportunity. Every deal has a catch — and you know it.",
    quote: "Everything has a price.",
    portrait: "/images/ursula.jpg",
    accent: "#69C9B5",
  },
  {
    id: "hades",
    name: "HADES",
    title: "The Sarcastic Chaos-Maker",
    description:
      "You bring quick wit, restless energy and a talent for turning a quiet room upside down. You are impatient with nonsense, allergic to boring situations and always ready with one more perfectly timed remark.",
    quote: "Is this a bad time?",
    portrait: "/images/hades.jpg",
    accent: "#E68A4C",
  },
  {
    id: "maleficent",
    name: "MALEFICENT",
    title: "The Elegant Powerhouse",
    description:
      "Calm, commanding and entirely your own person, you don't chase attention — it finds you. You move with intention, keep your standards high and never mistake quietness for weakness.",
    quote: "Well, well.",
    portrait: "/images/maleficent.jpg",
    accent: "#B9A5E8",
  },
  {
    id: "cruella",
    name: "CRUELLA DE VIL",
    title: "The Bold Fashion Icon",
    description:
      "You were never designed to blend in. Daring, expressive and unapologetically extravagant, you turn every entrance into an event. Your style is a statement and subtlety is someone else's problem.",
    quote: "Darling, looking fabulous is a full-time job.",
    portrait: "/images/cruella.jpg",
    accent: "#E6A0B5",
  },
];

const questions: Question[] = [
  {
    prompt: "Someone challenges your intelligence. What's your move?",
    answers: [
      { text: "Let them talk. I already have a plan.", villain: "scar" },
      { text: "Give them a smile they'll never forget.", villain: "ursula" },
      { text: "Prove them wrong with a little dramatic flair.", villain: "hades" },
      { text: "Make them regret underestimating me.", villain: "maleficent" },
    ],
  },
  {
    prompt: "Pick your dream hideout.",
    answers: [
      { text: "A mysterious castle with a secret library.", villain: "scar" },
      { text: "A glamorous underwater palace.", villain: "ursula" },
      { text: "A luxurious mansion filled with designer fashion.", villain: "cruella" },
      { text: "A fiery underground lair with a spectacular view.", villain: "hades" },
    ],
  },
  {
    prompt: "Your friend says, “Don't make a scene.”",
    answers: [
      { text: "Too late. The scene has already begun.", villain: "hades" },
      { text: "I wasn't planning to. But now I might.", villain: "scar" },
      { text: "Darling, I never make a scene. I make an entrance.", villain: "cruella" },
      { text: "I'll sit back and enjoy the chaos.", villain: "maleficent" },
    ],
  },
  {
    prompt: "Choose your ideal superpower.",
    answers: [
      { text: "Knowing everyone's next move.", villain: "scar" },
      { text: "Making people agree to my deals.", villain: "ursula" },
      { text: "Controlling fire and creating magical chaos.", villain: "hades" },
      { text: "Turning every room into my personal runway.", villain: "cruella" },
    ],
  },
  {
    prompt: "Someone annoys you for the fifth time today.",
    answers: [
      { text: "I need a vacation. From humanity.", villain: "hades" },
      { text: "I shall remember this. Forever.", villain: "maleficent" },
      { text: "I'll give them a look they'll never forget.", villain: "ursula" },
      { text: "A little sarcasm should solve this.", villain: "scar" },
    ],
  },
  {
    prompt: "At a party, you're most likely to...",
    answers: [
      { text: "Observe everyone and figure out the dynamics.", villain: "scar" },
      { text: "Cause a little harmless mischief.", villain: "hades" },
      { text: "Become the centre of attention without trying.", villain: "cruella" },
      { text: "Make witty comments and enjoy the drama.", villain: "ursula" },
    ],
  },
  {
    prompt: "Your final villain entrance soundtrack?",
    answers: [
      { text: "A grand, dramatic orchestral entrance.", villain: "maleficent" },
      { text: "Something mysterious, elegant and magical.", villain: "ursula" },
      { text: "A glamorous fashion-show soundtrack.", villain: "cruella" },
      { text: "An upbeat chaotic entrance with flames and fireworks.", villain: "hades" },
    ],
  },
];

const backgroundClasses = [
  "sienna",
  "bronze",
  "indigo",
  "venom",
  "gold",
];

function App() {
  const [screen, setScreen] = useState<
    "welcome" | "quiz" | "result"
  >("welcome");

  const [questionIndex, setQuestionIndex] = useState(0);

  const [scores, setScores] = useState<Record<VillainId, number>>({
    scar: 0,
    ursula: 0,
    hades: 0,
    maleficent: 0,
    cruella: 0,
  });

  const [picked, setPicked] = useState<number | null>(null);

  const [musicEnabled, setMusicEnabled] = useState(true);

  const welcomeAudio = useRef<HTMLAudioElement>(null);
  const revealAudio = useRef<HTMLAudioElement>(null);

  const winner = useMemo(() => {
    const order: VillainId[] = [
      "scar",
      "ursula",
      "hades",
      "maleficent",
      "cruella",
    ];

    const winningId = order.reduce(
      (best, current) =>
        scores[current] > scores[best] ? current : best,
      order[0]
    );

    return villains.find(
      (villain) => villain.id === winningId
    )!;
  }, [scores]);

  const currentQuestion = questions[questionIndex];

  // WELCOME MUSIC
  function playWelcomeMusic() {
    if (!musicEnabled) return;

    revealAudio.current?.pause();

    if (welcomeAudio.current) {
      welcomeAudio.current.currentTime = 0;

      welcomeAudio.current.play().catch(() => {
        console.log("Welcome music could not start.");
      });
    }
  }

  // VILLAIN REVEAL MUSIC
  function playRevealMusic() {
    welcomeAudio.current?.pause();

    if (!musicEnabled || !revealAudio.current) return;

    revealAudio.current.currentTime = 0;

    revealAudio.current.play().catch(() => {
      console.log("Reveal music could not start.");
    });
  }

  // MUSIC ON / OFF
  function toggleMusic() {
    const nextState = !musicEnabled;

    setMusicEnabled(nextState);

    if (!nextState) {
      welcomeAudio.current?.pause();
      revealAudio.current?.pause();
      return;
    }

    if (screen === "result") {
      playRevealMusic();
    } else {
      playWelcomeMusic();
    }
  }

  function startQuiz() {
    revealAudio.current?.pause();

    setQuestionIndex(0);
    setPicked(null);

    setScores({
      scar: 0,
      ursula: 0,
      hades: 0,
      maleficent: 0,
      cruella: 0,
    });

    setScreen("quiz");

    playWelcomeMusic();
  }

  function chooseAnswer(answer: Answer, index: number) {
    if (picked !== null) return;

    setPicked(index);

    const updatedScores = {
      ...scores,
      [answer.villain]: scores[answer.villain] + 1,
    };

    setScores(updatedScores);

    // Start the reveal soundtrack on the final answer click.
    if (questionIndex === questions.length - 1) {
      playRevealMusic();
    }

    window.setTimeout(() => {
      if (questionIndex === questions.length - 1) {
        setScreen("result");
      } else {
        setQuestionIndex((value) => value + 1);
        setPicked(null);
      }
    }, 550);
  }

  async function shareResult() {
    const shareText =
      `My villain identity is ${winner.name} — ${winner.title}! ` +
      "Discover yours at The Villain Lab.";

    try {
      if (navigator.share) {
        await navigator.share({
          title: "The Villain Lab",
          text: shareText,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
        window.alert("Your result has been copied!");
      }
    } catch {
      // Sharing was cancelled or is unavailable.
    }
  }

  const backgroundClass =
    screen === "quiz"
      ? backgroundClasses[
          questionIndex % backgroundClasses.length
        ]
      : screen === "welcome"
        ? "indigo"
        : backgroundClasses[
            villains.findIndex(
              (villain) => villain.id === winner.id
            )
          ];

  return (
    <main className={`app-shell ${backgroundClass}`}>

      {/* AUDIO FILES */}
      <audio
        ref={welcomeAudio}
        src="/audio/welcome.mp3"
        preload="auto"
      />

      <audio
        ref={revealAudio}
        src="/audio/reveal.mp3"
        preload="auto"
      />

      <div className="ambient-stars" aria-hidden="true">
        ✦　·　✧　　 ·　✦　　·　✧
      </div>

      <header className="topbar">
        <button
          className="wordmark"
          onClick={() => {
            welcomeAudio.current?.pause();
            revealAudio.current?.pause();
            setScreen("welcome");
          }}
        >
          THE VILLAIN LAB
        </button>

        <span className="topbar-note">
          A PERSONALITY EXPERIMENT
        </span>

        <button
          className="music-toggle"
          onClick={toggleMusic}
          aria-label={musicEnabled ? "Turn music off" : "Turn music on"}
        >
          {musicEnabled ? "♫ MUSIC ON" : "♫ MUSIC OFF"}
        </button>
      </header>

      {screen === "welcome" && (
        <section className="welcome-screen">
          <div className="welcome-copy">
            <p className="eyebrow">
              A personality quiz for the wickedly curious
            </p>

            <h1>
              <span>THE</span>
              VILLAIN
              <br />
              <em>LAB</em>
            </h1>

            <p className="welcome-subtitle">
              Every villain has a little chaos in them.
              <br />
              Discover yours.
            </p>

            <button
              className="start-button"
              onClick={startQuiz}
            >
              ✦ &nbsp; START EXPERIMENT &nbsp; ✦
            </button>

            <p className="microcopy">
              ✦ SEVEN QUESTIONS &nbsp; · &nbsp; ONE VILLAIN
              &nbsp; · &nbsp; ZERO WRONG ANSWERS
            </p>
          </div>

          <div
            className="welcome-art"
            role="img"
            aria-label="An enchanted laboratory with magical potions"
          >
            <div className="orb orb-one">✧</div>
            <div className="orb orb-two">✦</div>

            <div className="potion potion-pink"></div>
            <div className="potion potion-gold"></div>

            <div className="cauldron">✦</div>

            <p>
              THE EXPERIMENT
              <br />
              <small>BEGINS WITH YOU</small>
            </p>
          </div>
        </section>
      )}

      {screen === "quiz" && (
        <section className="quiz-screen">
          <div className="quiz-inner">
            <div className="quiz-meta">
              <span>THE VILLAIN LAB</span>
              <span>
                QUESTION {questionIndex + 1} / {questions.length}
              </span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    ((questionIndex + 1) / questions.length) * 100
                  }%`,
                }}
              />
            </div>

            <p className="eyebrow">
              THE EXPERIMENT IS IN PROGRESS
            </p>

            <h2>{currentQuestion.prompt}</h2>

            <div className="answer-grid">
              {currentQuestion.answers.map((answer, index) => (
                <button
                  key={`${questionIndex}-${index}`}
                  className={`answer-button answer-${index + 1} ${
                    picked === index ? "selected" : ""
                  }`}
                  onClick={() => chooseAnswer(answer, index)}
                  disabled={picked !== null}
                >
                  <span className="answer-star">✦</span>
                  <span>{answer.text}</span>
                  <span className="answer-sparkle">✧</span>
                </button>
              ))}
            </div>

            <p className="question-footnote">
              CHOOSE WISELY. YOUR TRUE NATURE IS SHOWING.
            </p>
          </div>
        </section>
      )}

      {screen === "result" && (
        <section className="result-screen">
          <div className="result-copy">
            <p className="eyebrow">
              YOUR VILLAIN IDENTITY
            </p>

            <h2>{winner.name}</h2>

            <p
              className="result-title"
              style={{ color: winner.accent }}
            >
              {winner.title}
            </p>

            <div className="gold-rule"></div>

            <p className="result-description">
              {winner.description}
            </p>

            <blockquote>
              “{winner.quote}”
              <cite>— {winner.name}</cite>
            </blockquote>

            <div className="result-actions">
              <button
                className="start-button compact"
                onClick={shareResult}
              >
                ✦ SHARE YOUR RESULT ✦
              </button>

              <button
                className="restart-button"
                onClick={startQuiz}
              >
                ↻ TRY AGAIN
              </button>
            </div>
          </div>

          <div className="portrait-wrap">
            <img
              className="villain-portrait"
              src={winner.portrait}
              alt={`${winner.name} villain portrait`}
            />

            <div className="portrait-caption">
              THE VILLAIN LAB
              <span>✦</span>
            </div>
          </div>
        </section>
      )}

      <footer className="footer-mark">
        THE VILLAIN LAB
        <span>✦</span>
        DISCOVER YOUR DARK SIDE
      </footer>
    </main>
  );
}

export default App;
