'use client';

import { useEffect, useMemo, useState } from 'react';

type InteractiveHubProps = {
  variant?: 'homepage' | 'embedded';
};

type ArchetypeKey = 'playmaker' | 'finisher' | 'leader' | 'artist';

type PersonalityOption = {
  label: string;
  scores: Record<ArchetypeKey, number>;
};

type TriviaQuestion = {
  question: string;
  options: string[];
  answer: number;
};

const personalityQuestions: Array<{
  id: string;
  prompt: string;
  options: PersonalityOption[];
}> = [
  {
    id: 'pressure',
    prompt: 'How do you want to decide a big match?',
    options: [
      { label: 'Slip in the killer pass', scores: { playmaker: 3, finisher: 0, leader: 1, artist: 1 } },
      { label: 'Take the final shot yourself', scores: { playmaker: 0, finisher: 3, leader: 1, artist: 1 } },
      { label: 'Calm the game down and lift the team', scores: { playmaker: 1, finisher: 0, leader: 3, artist: 0 } },
      { label: 'Create one moment of pure magic', scores: { playmaker: 1, finisher: 1, leader: 0, artist: 3 } },
    ],
  },
  {
    id: 'style',
    prompt: 'Which football quality do you admire most?',
    options: [
      { label: 'Vision and control of the whole match', scores: { playmaker: 3, finisher: 0, leader: 1, artist: 0 } },
      { label: 'Cold-blooded finishing in front of goal', scores: { playmaker: 0, finisher: 3, leader: 0, artist: 0 } },
      { label: 'Leadership and refusal to fold under pressure', scores: { playmaker: 0, finisher: 0, leader: 3, artist: 1 } },
      { label: 'Freedom, flair, and creativity', scores: { playmaker: 1, finisher: 0, leader: 0, artist: 3 } },
    ],
  },
  {
    id: 'moment',
    prompt: 'On a World Cup stage, what memory would you want to leave behind?',
    options: [
      { label: 'A masterclass in orchestration', scores: { playmaker: 3, finisher: 0, leader: 1, artist: 0 } },
      { label: 'The winning goal and the decisive numbers', scores: { playmaker: 0, finisher: 3, leader: 0, artist: 1 } },
      { label: 'Lifting the trophy as the team leader', scores: { playmaker: 0, finisher: 0, leader: 3, artist: 0 } },
      { label: 'A goal people replay for years', scores: { playmaker: 0, finisher: 1, leader: 0, artist: 3 } },
    ],
  },
];

const archetypeResults: Record<
  ArchetypeKey,
  { name: string; title: string; summary: string; accent: string }
> = {
  playmaker: {
    name: 'Lionel Messi',
    title: 'You are the rhythm-master legend type',
    summary: 'You shape matches through vision, calm decision-making, and the pass that changes everything.',
    accent: 'from-[#87d2ff] to-[#2d7dbd]',
  },
  finisher: {
    name: 'Cristiano Ronaldo',
    title: 'You are the pure match-winner type',
    summary: 'You believe the cleanest way to decide a game is to turn the biggest chance into the biggest moment.',
    accent: 'from-[#f8dfa0] to-[#d89f2d]',
  },
  leader: {
    name: 'Zinedine Zidane',
    title: 'You are the big-stage leader type',
    summary: 'Your strongest trait is authority under pressure, with the ability to settle the whole team when it matters most.',
    accent: 'from-[#9ee0b8] to-[#3b9367]',
  },
  artist: {
    name: 'Ronaldinho',
    title: 'You are the creative artist type',
    summary: 'You chase joy, invention, and unforgettable moments, always looking for the most imaginative way to change a match.',
    accent: 'from-[#ffb46b] to-[#d04f2b]',
  },
};

const worldCupPredictionOptions = [
  { id: 'argentina', label: 'Argentina' },
  { id: 'france', label: 'France' },
  { id: 'brazil', label: 'Brazil' },
  { id: 'spain', label: 'Spain' },
  { id: 'england', label: 'England' },
  { id: 'other', label: 'Other contender' },
] as const;

const basePredictionCounts: Record<(typeof worldCupPredictionOptions)[number]['id'], number> = {
  argentina: 23,
  france: 15,
  brazil: 22,
  spain: 10,
  england: 16,
  other: 14,
};

const triviaQuestions: TriviaQuestion[] = [
  { question: 'In which year was the first FIFA World Cup held?', options: ['1926', '1930', '1934', '1938'], answer: 1 },
  { question: 'Which nation has won the most World Cup titles?', options: ['Germany', 'Argentina', 'Brazil', 'Italy'], answer: 2 },
  { question: 'Who won the 2022 FIFA World Cup?', options: ['France', 'Argentina', 'Croatia', 'Brazil'], answer: 1 },
  { question: 'Who is the all-time top scorer in World Cup history?', options: ['Ronaldo', 'Miroslav Klose', 'Gerd Muller', 'Messi'], answer: 1 },
  { question: 'Who won the 1966 FIFA World Cup?', options: ['Brazil', 'West Germany', 'England', 'Italy'], answer: 2 },
  { question: 'Which player won the World Cup at age 17 in 1958?', options: ['Pele', 'Maradona', 'Beckenbauer', 'Cruyff'], answer: 0 },
  { question: 'How many teams will play in the 2026 FIFA World Cup?', options: ['32', '40', '48', '64'], answer: 2 },
  { question: 'Which country won its first World Cup in 2010?', options: ['Spain', 'Netherlands', 'Germany', 'Uruguay'], answer: 0 },
  { question: 'What is the most widely cited material of the World Cup trophy?', options: ['Pure silver', '18K gold', 'Bronze', 'Gold-plated steel'], answer: 1 },
  { question: 'Which country hosted the 1998 FIFA World Cup?', options: ['Germany', 'United States', 'France', 'Japan'], answer: 2 },
];

export default function InteractiveHub({ variant = 'homepage' }: InteractiveHubProps) {
  const [personalityAnswers, setPersonalityAnswers] = useState<Record<string, number>>({});
  const [currentPersonalityStep, setCurrentPersonalityStep] = useState(0);
  const [isPersonalityResultOpen, setIsPersonalityResultOpen] = useState(false);
  const [predictionVote, setPredictionVote] = useState<string | null>(null);
  const [customContender, setCustomContender] = useState('');
  const [customContenderInput, setCustomContenderInput] = useState('');
  const [isCustomContenderOpen, setIsCustomContenderOpen] = useState(false);
  const [triviaAnswers, setTriviaAnswers] = useState<Record<number, number>>({});
  const [triviaSubmitted, setTriviaSubmitted] = useState(false);
  const isEmbedded = variant === 'embedded';

  useEffect(() => {
    try {
      const savedVote = localStorage.getItem('footballers-worldcup-vote');
      const savedCustomContender = localStorage.getItem('footballers-worldcup-other-contender');
      const savedTrivia = localStorage.getItem('footballers-trivia-answers');
      const savedTriviaSubmitted = localStorage.getItem('footballers-trivia-submitted');

      localStorage.removeItem('footballers-worldcup-vote-counts');
      if (savedVote) setPredictionVote(savedVote);
      if (savedCustomContender) {
        setCustomContender(savedCustomContender);
        setCustomContenderInput(savedCustomContender);
      }
      if (savedTrivia) setTriviaAnswers(JSON.parse(savedTrivia) as Record<number, number>);
      if (savedTriviaSubmitted === 'true') setTriviaSubmitted(true);
    } catch (error) {
      console.error('Error restoring interactive hub state:', error);
    }
  }, []);

  const personalityResult = useMemo(() => {
    if (Object.keys(personalityAnswers).length !== personalityQuestions.length) return null;

    const totals: Record<ArchetypeKey, number> = {
      playmaker: 0,
      finisher: 0,
      leader: 0,
      artist: 0,
    };

    personalityQuestions.forEach((question) => {
      const optionIndex = personalityAnswers[question.id];
      const option = question.options[optionIndex];
      if (!option) return;
      (Object.keys(option.scores) as ArchetypeKey[]).forEach((key) => {
        totals[key] += option.scores[key];
      });
    });

    return (Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] as ArchetypeKey) ?? null;
  }, [personalityAnswers]);

  const triviaScore = useMemo(() => {
    if (!triviaSubmitted) return null;
    return triviaQuestions.reduce((score, question, index) => {
      return score + (triviaAnswers[index] === question.answer ? 1 : 0);
    }, 0);
  }, [triviaAnswers, triviaSubmitted]);

  useEffect(() => {
    if (personalityResult) {
      setIsPersonalityResultOpen(true);
    }
  }, [personalityResult]);

  const totalVotes = useMemo(() => {
    return Object.values(basePredictionCounts).reduce((sum, count) => sum + count, 0);
  }, []);

  const maxPersonalityWindowStart = Math.max(0, personalityQuestions.length - 2);
  const visiblePersonalityQuestions = personalityQuestions.slice(
    currentPersonalityStep,
    currentPersonalityStep + 2
  );
  const visibleQuestionStart = currentPersonalityStep + 1;
  const visibleQuestionEnd = Math.min(
    currentPersonalityStep + visiblePersonalityQuestions.length,
    personalityQuestions.length
  );
  const canAdvancePersonality = visiblePersonalityQuestions.every(
    (question) => personalityAnswers[question.id] !== undefined
  );

  const handlePersonalityAnswer = (questionId: string, optionIndex: number) => {
    setPersonalityAnswers((current) => ({ ...current, [questionId]: optionIndex }));
  };

  const handlePredictionVote = (teamId: string) => {
    setPredictionVote(teamId);
    try {
      localStorage.setItem('footballers-worldcup-vote', teamId);
      localStorage.removeItem('footballers-worldcup-vote-counts');
    } catch (error) {
      console.error('Error saving world cup vote:', error);
    }
  };

  const openCustomContender = () => {
    setCustomContenderInput(customContender);
    setIsCustomContenderOpen(true);
  };

  const closeCustomContender = () => {
    setIsCustomContenderOpen(false);
  };

  const submitCustomContender = () => {
    const contender = customContenderInput.trim();
    if (!contender) return;

    setCustomContender(contender);
    setPredictionVote('other');
    setIsCustomContenderOpen(false);

    try {
      localStorage.setItem('footballers-worldcup-vote', 'other');
      localStorage.setItem('footballers-worldcup-other-contender', contender);
      localStorage.removeItem('footballers-worldcup-vote-counts');
    } catch (error) {
      console.error('Error saving custom contender:', error);
    }
  };

  const handleTriviaAnswer = (questionIndex: number, optionIndex: number) => {
    setTriviaAnswers((current) => {
      const next = { ...current, [questionIndex]: optionIndex };
      try {
        localStorage.setItem('footballers-trivia-answers', JSON.stringify(next));
      } catch (error) {
        console.error('Error saving trivia answers:', error);
      }
      return next;
    });
  };

  const submitTrivia = () => {
    setTriviaSubmitted(true);
    try {
      localStorage.setItem('footballers-trivia-submitted', 'true');
    } catch (error) {
      console.error('Error saving trivia submitted state:', error);
    }
  };

  const resetTrivia = () => {
    setTriviaAnswers({});
    setTriviaSubmitted(false);
    try {
      localStorage.removeItem('footballers-trivia-answers');
      localStorage.removeItem('footballers-trivia-submitted');
    } catch (error) {
      console.error('Error resetting trivia:', error);
    }
  };

  return (
    <section className={isEmbedded ? 'soft-card overflow-hidden p-6 md:p-8' : 'section-shell pt-0'}>
      <div className={isEmbedded ? '' : 'container-shell'}>
        <div className={isEmbedded ? '' : 'glass-panel overflow-hidden p-6 md:p-8'}>
          <div className="grid items-stretch gap-6 xl:grid-cols-3">
            <article className="soft-card flex h-full min-h-[42rem] flex-col p-6 xl:min-h-[48rem]">
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Legend Quiz</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">Which football legend are you?</h3>
              <div className="mt-6 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.22em] text-[#7f8d85]">
                  <span>
                    Questions {visibleQuestionStart}-{visibleQuestionEnd} of {personalityQuestions.length}
                  </span>
                  <span>
                    {Object.keys(personalityAnswers).length}/{personalityQuestions.length} answered
                  </span>
                </div>

                <div className="mt-4 rounded-[1.4rem] border border-white/10 bg-white/5 p-5">
                  <div className="space-y-5">
                    {visiblePersonalityQuestions.map((question, questionOffset) => (
                      <div
                        key={question.id}
                        className={questionOffset > 0 ? 'border-t border-white/10 pt-5' : ''}
                      >
                        <div className="text-xs uppercase tracking-[0.2em] text-[#7f8d85]">
                          Question {currentPersonalityStep + questionOffset + 1}
                        </div>
                        <div className="mt-3 text-sm font-medium text-white">{question.prompt}</div>
                        <div className="mt-4 grid gap-2">
                          {question.options.map((option, optionIndex) => {
                            const active = personalityAnswers[question.id] === optionIndex;

                            return (
                              <button
                                key={option.label}
                                type="button"
                                onClick={() => handlePersonalityAnswer(question.id, optionIndex)}
                                className={`rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                                  active
                                    ? 'border-[#54b87e]/50 bg-[#123124] text-white'
                                    : 'border-white/10 bg-[#0b1210] text-[#aab4ae] hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {option.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentPersonalityStep((step) => Math.max(0, step - 1))}
                    disabled={currentPersonalityStep === 0}
                    className="button-secondary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPersonalityStep((step) =>
                        Math.min(maxPersonalityWindowStart, step + 1)
                      )
                    }
                    disabled={
                      !canAdvancePersonality || currentPersonalityStep === maxPersonalityWindowStart
                    }
                    className="button-primary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                  </button>
                  {personalityResult ? (
                    <button
                      type="button"
                      onClick={() => setIsPersonalityResultOpen(true)}
                      className="button-secondary"
                    >
                      View result
                    </button>
                  ) : null}
                </div>
              </div>
            </article>

            <article className="soft-card flex h-full min-h-[42rem] flex-col p-6 xl:min-h-[48rem]">
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Champion Poll</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">Who is your World Cup winner pick?</h3>
              <div className="mt-6 flex-1 space-y-3">
                {worldCupPredictionOptions.map((option) => {
                  const count = basePredictionCounts[option.id];
                  const percentage = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                  const voted = predictionVote === option.id;
                  const customPicked = option.id === 'other' && customContender;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        option.id === 'other' ? openCustomContender() : handlePredictionVote(option.id)
                      }
                      className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                        voted
                          ? 'border-[#54b87e]/50 bg-[#123124]'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="text-base font-medium text-white">
                            {option.id === 'other' && voted && customContender ? customContender : option.label}
                          </div>
                          {customPicked ? (
                            <div className={`mt-1 text-xs ${voted ? 'text-[#b8dfc7]' : 'text-[#8fa099]'}`}>
                              {voted ? 'Your custom pick' : `Saved pick: ${customContender}`}
                            </div>
                          ) : null}
                        </div>
                        <span className="text-sm text-[#aab4ae]">{percentage}%</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-white/10">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-[#54b87e] to-[#9ce0b9]"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="mt-3 text-xs tracking-[0.18em] text-[#7f8d85]">
                        {percentage}% of fans picked this
                      </div>
                    </button>
                  );
                })}
              </div>
            </article>

            <article className="soft-card flex h-full min-h-[42rem] flex-col p-6 xl:min-h-[48rem]">
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Trivia Challenge</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">Test your World Cup Knowledge</h3>

              <div className="trivia-scroll mt-6 max-h-[34rem] flex-1 space-y-5 overflow-y-auto pr-2 xl:min-h-0">
                {triviaQuestions.map((question, questionIndex) => (
                  <div key={question.question} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-sm font-medium text-white">
                      {questionIndex + 1}. {question.question}
                    </div>
                    <div className="mt-3 grid gap-2">
                      {question.options.map((option, optionIndex) => {
                        const selected = triviaAnswers[questionIndex] === optionIndex;
                        const showCorrect = triviaSubmitted && question.answer === optionIndex;
                        const showWrong = triviaSubmitted && selected && question.answer !== optionIndex;

                        return (
                          <button
                            key={option}
                            type="button"
                            disabled={triviaSubmitted}
                            onClick={() => handleTriviaAnswer(questionIndex, optionIndex)}
                            className={`rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                              showCorrect
                                ? 'border-[#54b87e]/50 bg-[#123124] text-white'
                                : showWrong
                                  ? 'border-red-500/40 bg-red-500/10 text-red-100'
                                  : selected
                                    ? 'border-[#8bb4f8]/50 bg-[#16243a] text-white'
                                    : 'border-white/10 bg-[#0b1210] text-[#aab4ae] hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={submitTrivia}
                  disabled={triviaSubmitted || Object.keys(triviaAnswers).length !== triviaQuestions.length}
                  className="button-primary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Submit
                </button>
                <button type="button" onClick={resetTrivia} className="button-secondary">
                  restart
                </button>
              </div>

              {triviaScore !== null ? (
                <div className="mt-6 rounded-2xl border border-[#54b87e]/20 bg-[#0d1a14] p-5">
                  <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Your score</div>
                  <div className="mt-3 text-3xl font-bold text-white">{triviaScore} / 10</div>
                  <p className="mt-2 text-sm text-[#aab4ae]">
                    {triviaScore >= 8
                      ? 'You really know your World Cup history.'
                      : triviaScore >= 5
                        ? 'A solid base. One more round and you will look sharper.'
                        : 'A fun excuse to brush up and try again.'}
                  </p>
                </div>
              ) : null}
            </article>
          </div>
        </div>
      </div>

      {isEmbedded && isCustomContenderOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,8,7,0.72)] px-4">
          <div className="w-full max-w-md rounded-[1.6rem] border border-white/10 bg-[#0d1412] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Other Contender</div>
            <h3 className="mt-4 text-2xl font-semibold text-white">Pick your own team</h3>

            <label className="mt-5 block text-sm text-[#c7d0ca]">
              Team or country
              <input
                type="text"
                value={customContenderInput}
                onChange={(event) => setCustomContenderInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    submitCustomContender();
                  }
                }}
                placeholder="Type your contender"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0a110f] px-4 py-3 text-white outline-none transition-colors placeholder:text-[#6f7d76] focus:border-[#54b87e]/50"
                autoFocus
              />
            </label>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={submitCustomContender} className="button-primary">
                Submit
              </button>
              <button type="button" onClick={closeCustomContender} className="button-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {personalityResult && isPersonalityResultOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,8,7,0.72)] px-4">
          <div
            className={`w-full max-w-lg rounded-[1.6rem] bg-gradient-to-br ${archetypeResults[personalityResult].accent} p-[1px] shadow-[0_24px_80px_rgba(0,0,0,0.45)]`}
          >
            <div className="rounded-[1.55rem] border border-white/10 bg-[#08100d] p-6">
              <div className="text-sm uppercase tracking-[0.24em] text-[#d8efe2]">Your result</div>
              <h3 className="mt-4 text-3xl font-bold text-white">
                {archetypeResults[personalityResult].name}
              </h3>
              <div className="mt-3 text-lg font-medium text-[#d9f4e5]">
                {archetypeResults[personalityResult].title}
              </div>
              <p className="mt-4 text-sm leading-7 text-[#c4d4cc]">
                {archetypeResults[personalityResult].summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsPersonalityResultOpen(false)}
                  className="button-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
