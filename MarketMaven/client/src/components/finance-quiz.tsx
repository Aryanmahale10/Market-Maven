import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Lightbulb, Award, Target, TrendingUp, Loader2, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { staticQuizQuestions, quizCategories } from "@/data/quiz-questions";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  hint?: string;
}

interface QuizSession {
  currentQuestion: number;
  totalQuestions: number;
  score: number;
  correctAnswers: number;
  answers: Array<{
    questionId: string;
    selectedAnswer: number;
    isCorrect: boolean;
    timeSpent: number;
  }>;
  startTime: Date;
}

export default function FinanceQuiz() {
  const [quizSession, setQuizSession] = useState<QuizSession | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<Date>(new Date());
  const [selectedCategory, setSelectedCategory] = useState('general');
  const { toast } = useToast();

  // Fetch quiz statistics
  const { data: quizStats } = useQuery({
    queryKey: ['/api/quiz/stats'],
  });

  // Generate new quiz question
  const generateQuestionMutation = useMutation({
    mutationFn: async (category: string) => {
      const response = await apiRequest('POST', '/api/quiz/question', { category });
      return response.json();
    },
    onSuccess: (data: QuizQuestion) => {
      setCurrentQuestion(data);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setShowHint(false);
      setQuestionStartTime(new Date());
    },
    onError: (error) => {
      console.error('Failed to generate question:', error);
      // Fallback to static questions
      const availableQuestions = staticQuizQuestions.filter(q => 
        selectedCategory === 'general' || q.category === selectedCategory
      );
      if (availableQuestions.length > 0) {
        const randomQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
        setCurrentQuestion(randomQuestion);
        setSelectedAnswer(null);
        setShowExplanation(false);
        setShowHint(false);
        setQuestionStartTime(new Date());
      }
    }
  });

  // Submit quiz session
  const submitSessionMutation = useMutation({
    mutationFn: async (sessionData: { score: number; totalQuestions: number; correctAnswers: number }) => {
      const response = await apiRequest('POST', '/api/quiz/submit', sessionData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/quiz/stats'] });
      toast({
        title: "Quiz Completed!",
        description: "Your results have been saved.",
      });
    }
  });

  const startQuiz = () => {
    const newSession: QuizSession = {
      currentQuestion: 0,
      totalQuestions: 10,
      score: 0,
      correctAnswers: 0,
      answers: [],
      startTime: new Date()
    };
    setQuizSession(newSession);
    generateQuestionMutation.mutate(selectedCategory);
  };

  const submitAnswer = () => {
    if (!currentQuestion || !quizSession || selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const timeSpent = Date.now() - questionStartTime.getTime();
    const pointsEarned = isCorrect ? 100 : 0;

    const updatedSession = {
      ...quizSession,
      currentQuestion: quizSession.currentQuestion + 1,
      score: quizSession.score + pointsEarned,
      correctAnswers: quizSession.correctAnswers + (isCorrect ? 1 : 0),
      answers: [
        ...quizSession.answers,
        {
          questionId: currentQuestion.id,
          selectedAnswer,
          isCorrect,
          timeSpent
        }
      ]
    };

    setQuizSession(updatedSession);
    setShowExplanation(true);

    // Check if quiz is complete
    if (updatedSession.currentQuestion >= updatedSession.totalQuestions) {
      submitSessionMutation.mutate({
        score: updatedSession.score,
        totalQuestions: updatedSession.totalQuestions,
        correctAnswers: updatedSession.correctAnswers
      });
    }
  };

  const nextQuestion = () => {
    if (!quizSession || quizSession.currentQuestion >= quizSession.totalQuestions) {
      setQuizSession(null);
      setCurrentQuestion(null);
      return;
    }
    generateQuestionMutation.mutate(selectedCategory);
  };

  const skipQuestion = () => {
    if (!currentQuestion || !quizSession) return;

    const timeSpent = Date.now() - questionStartTime.getTime();
    const updatedSession = {
      ...quizSession,
      currentQuestion: quizSession.currentQuestion + 1,
      answers: [
        ...quizSession.answers,
        {
          questionId: currentQuestion.id,
          selectedAnswer: -1, // -1 indicates skipped
          isCorrect: false,
          timeSpent
        }
      ]
    };

    setQuizSession(updatedSession);

    if (updatedSession.currentQuestion >= updatedSession.totalQuestions) {
      submitSessionMutation.mutate({
        score: updatedSession.score,
        totalQuestions: updatedSession.totalQuestions,
        correctAnswers: updatedSession.correctAnswers
      });
      setQuizSession(null);
      setCurrentQuestion(null);
    } else {
      generateQuestionMutation.mutate(selectedCategory);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-secondary/10 text-secondary';
      case 'intermediate': return 'bg-accent/10 text-accent-foreground';
      case 'advanced': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  // Initialize with a static question if no session is active
  useEffect(() => {
    if (!quizSession && !currentQuestion && staticQuizQuestions.length > 0) {
      const randomQuestion = staticQuizQuestions[0]; // Default to first question
      setCurrentQuestion(randomQuestion);
    }
  }, [quizSession, currentQuestion]);

  return (
    <section id="quiz" className="py-16 bg-background" data-testid="quiz-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="quiz-title">
            Finance Quiz Challenge
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="quiz-subtitle">
            Test your financial knowledge with our "Guess the Term" game
          </p>
        </div>

        {!quizSession ? (
          // Quiz Setup
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Start a New Quiz</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Choose a category:
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {quizCategories.map((category) => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(category.id)}
                        data-testid={`category-${category.id}`}
                      >
                        {category.label}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button onClick={startQuiz} className="w-full" data-testid="start-quiz">
                  Start Quiz (10 Questions)
                </Button>
              </CardContent>
            </Card>

            {/* Sample Question Preview */}
            {currentQuestion && (
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Sample Question</CardTitle>
                    <Badge className={getDifficultyColor(currentQuestion.difficulty)}>
                      {currentQuestion.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-bold text-foreground mb-4" data-testid="sample-question">
                      {currentQuestion.question}
                    </h3>
                    {currentQuestion.hint && (
                      <p className="text-muted-foreground text-sm">
                        Hint: {currentQuestion.hint}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => (
                      <div
                        key={index}
                        className="p-4 border border-border rounded-lg text-left cursor-not-allowed opacity-75"
                        data-testid={`sample-option-${index}`}
                      >
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center mr-3 text-sm font-medium">
                            {String.fromCharCode(65 + index)}
                          </div>
                          <span className="text-foreground">{option}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Start the quiz to answer questions and earn points!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          // Active Quiz
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center mb-4">
                <div className="text-lg font-semibold text-foreground" data-testid="quiz-progress">
                  Question {quizSession.currentQuestion + 1} of {quizSession.totalQuestions}
                </div>
                <Badge className="bg-accent/10 text-accent-foreground" data-testid="quiz-score">
                  Score: {quizSession.score} points
                </Badge>
              </div>
              <Progress 
                value={((quizSession.currentQuestion + 1) / quizSession.totalQuestions) * 100} 
                className="w-full"
                data-testid="quiz-progress-bar"
              />
            </CardHeader>

            {currentQuestion && quizSession.currentQuestion < quizSession.totalQuestions && (
              <CardContent>
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    <Badge className={getDifficultyColor(currentQuestion.difficulty)}>
                      {currentQuestion.difficulty}
                    </Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4" data-testid="current-question">
                    {currentQuestion.question}
                  </h3>
                  {showHint && currentQuestion.hint && (
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-4">
                      <p className="text-accent-foreground text-sm">
                        💡 Hint: {currentQuestion.hint}
                      </p>
                    </div>
                  )}
                </div>

                {!showExplanation ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      {currentQuestion.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedAnswer(index)}
                          disabled={generateQuestionMutation.isPending}
                          className={`quiz-option p-4 border rounded-lg text-left transition-colors ${
                            selectedAnswer === index
                              ? 'bg-primary/10 border-primary'
                              : 'border-border hover:bg-muted/50'
                          }`}
                          data-testid={`option-${index}`}
                        >
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center mr-3 text-sm font-medium">
                              {String.fromCharCode(65 + index)}
                            </div>
                            <span className="text-foreground">{option}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-between items-center">
                      <Button
                        variant="ghost"
                        onClick={() => setShowHint(true)}
                        disabled={showHint}
                        data-testid="hint-button"
                      >
                        <Lightbulb className="mr-2 h-4 w-4" />
                        {showHint ? 'Hint Shown' : 'Need a hint?'}
                      </Button>
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          onClick={skipQuestion}
                          disabled={generateQuestionMutation.isPending}
                          data-testid="skip-question"
                        >
                          Skip Question
                        </Button>
                        <Button
                          onClick={submitAnswer}
                          disabled={selectedAnswer === null || generateQuestionMutation.isPending}
                          data-testid="submit-answer"
                        >
                          {generateQuestionMutation.isPending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          ) : null}
                          Submit Answer
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-6">
                    <div className="text-center">
                      {selectedAnswer === currentQuestion.correctAnswer ? (
                        <div className="flex items-center justify-center gap-2 text-secondary">
                          <CheckCircle className="h-6 w-6" />
                          <span className="text-lg font-semibold">Correct! +100 points</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-destructive">
                          <XCircle className="h-6 w-6" />
                          <span className="text-lg font-semibold">Incorrect</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-muted rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Explanation:</h4>
                      <p className="text-muted-foreground">{currentQuestion.explanation}</p>
                      {selectedAnswer !== currentQuestion.correctAnswer && (
                        <p className="text-sm text-foreground mt-2">
                          <strong>Correct answer:</strong> {String.fromCharCode(65 + currentQuestion.correctAnswer)}. {currentQuestion.options[currentQuestion.correctAnswer]}
                        </p>
                      )}
                    </div>

                    <div className="text-center">
                      <Button onClick={nextQuestion} data-testid="next-question">
                        {quizSession.currentQuestion + 1 >= quizSession.totalQuestions ? 'Finish Quiz' : 'Next Question'}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            )}

            {quizSession.currentQuestion >= quizSession.totalQuestions && (
              <CardContent>
                <div className="text-center space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-foreground">Quiz Complete!</h3>
                    <p className="text-muted-foreground">Great job completing the quiz!</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-foreground" data-testid="final-score">
                        {quizSession.score}
                      </div>
                      <div className="text-sm text-muted-foreground">Final Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary" data-testid="correct-answers">
                        {quizSession.correctAnswers}/{quizSession.totalQuestions}
                      </div>
                      <div className="text-sm text-muted-foreground">Correct</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-foreground" data-testid="accuracy">
                        {Math.round((quizSession.correctAnswers / quizSession.totalQuestions) * 100)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Accuracy</div>
                    </div>
                  </div>

                  <Button onClick={() => setQuizSession(null)} data-testid="start-new-quiz">
                    Start New Quiz
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>
        )}

        {/* Quiz Stats */}
        {quizStats && (
          <div className="grid grid-cols-3 gap-6 mt-8">
            <Card className="text-center" data-testid="stats-sessions">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <Target className="h-5 w-5 text-primary mr-2" />
                  <div className="text-2xl font-bold text-primary">{quizStats.totalSessions}</div>
                </div>
                <div className="text-sm text-muted-foreground">Quizzes Taken</div>
              </CardContent>
            </Card>
            <Card className="text-center" data-testid="stats-average">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-5 w-5 text-accent-foreground mr-2" />
                  <div className="text-2xl font-bold text-accent-foreground">
                    {Math.round(quizStats.averageScore)}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">Average Score</div>
              </CardContent>
            </Card>
            <Card className="text-center" data-testid="stats-best">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="h-5 w-5 text-secondary mr-2" />
                  <div className="text-2xl font-bold text-secondary">{quizStats.bestScore}</div>
                </div>
                <div className="text-sm text-muted-foreground">Best Score</div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
