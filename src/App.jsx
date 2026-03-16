import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ListFilter, Plus, Search, X } from "lucide-react";

const STORAGE_KEY = "boundary-cards-custom-v1";

const starterCards = [
  {
    id: 1,
    title: "Not listening to parents",
    category: "Listening",
    tags: ["listening", "cooperation", "follow through"],
    youngerText:
      "Your body is busy and listening feels hard right now. I need you to stop. If your body can’t stop, I will help your body stop.",
    olderText:
      "I can see you don’t want to do this. You don’t have to like it, and I still expect listening. If you can’t come now, I will come help you get started.",
  },
  {
    id: 2,
    title: "Tantrum or meltdown starting",
    category: "Big Feelings",
    tags: ["tantrum", "meltdown", "co-regulation"],
    youngerText:
      "Big feelings are here. You’re safe with me. I won’t let you hurt me or anyone else, and I’m staying close while your body calms down.",
    olderText:
      "You’re having a really big feeling. It makes sense this feels hard. I won’t let things get unsafe, and I’m here to help you through it.",
  },
  {
    id: 3,
    title: "Public tantrum",
    category: "Big Feelings",
    tags: ["public", "tantrum", "shopping"],
    youngerText:
      "This is a hard moment. I’m not changing my answer. I’m staying with you while you feel upset, and if needed I will move us to a quieter place.",
    olderText:
      "I can see this is really disappointing. My answer is still no. I’ll stay calm with you, and if this feels too big here I will help us move somewhere quieter.",
  },
  {
    id: 4,
    title: "Wanting something at the shops",
    category: "Big Feelings",
    tags: ["shopping", "no", "disappointment"],
    youngerText:
      "You really want that. I’m not buying it today. You can be upset, and I will stay with you while you feel disappointed.",
    olderText:
      "You’re disappointed because you really want that item. I hear you. The answer is still no, and I’m staying calm with you while you feel upset.",
  },
  {
    id: 5,
    title: "Leaving the house on time",
    category: "Transitions",
    tags: ["transition", "leaving", "routine"],
    youngerText:
      "It’s hard to leave when you’re still playing. It’s time to go now. If your body can’t walk to the door, I will help your body get there.",
    olderText:
      "You wish you had more time. I hear that. We’re leaving now. You can walk yourself, or I will help your body get to the car.",
  },
  {
    id: 6,
    title: "Leaving the playground",
    category: "Transitions",
    tags: ["playground", "transition", "leaving"],
    youngerText:
      "You wish we could stay longer. It’s hard to leave fun places. It’s time to go, and if your body can’t walk, I will carry you.",
    olderText:
      "Leaving fun places is hard. I know you want more time. It’s still time to go, and if you can’t walk with me I will help your body get to the car.",
  },
  {
    id: 7,
    title: "Screen time ending",
    category: "Transitions",
    tags: ["screens", "timer", "transition"],
    youngerText:
      "The timer rang. Screen time is finished. I’m turning it off now, and I’ll help your body through the disappointment.",
    olderText:
      "I know you want more time. The timer has ended, so screens are finished. I’m turning it off now and I’ll stay steady while you handle the disappointment.",
  },
  {
    id: 8,
    title: "Morning routine and getting dressed",
    category: "Transitions",
    tags: ["morning", "dressing", "routine"],
    youngerText:
      "Mornings are hard. I can see your body doesn’t want to get dressed. Clothes still need to go on. If your body can’t get dressed, I will help your body get dressed.",
    olderText:
      "Mornings can feel rushed. I get that you don’t feel like doing this. We still need to get dressed for school. If you’re stuck, I will help you stay on track one step at a time.",
  },
  {
    id: 9,
    title: "Bedtime resistance",
    category: "Transitions",
    tags: ["bedtime", "sleep", "routine"],
    youngerText:
      "You wish you could keep playing. Bedtime is here. I’ll stay for one cuddle, and then I will leave so your body can rest.",
    olderText:
      "Stopping for bedtime is hard when you’re not ready. It’s still time for sleep. I’ll help keep bedtime steady, and after our short cuddle I will leave so your body can rest.",
  },
  {
    id: 10,
    title: "Hitting a sibling",
    category: "Conflict",
    tags: ["hitting", "siblings", "safety"],
    youngerText:
      "You’re really mad. I won’t let you hit. I’m moving your body away and helping both bodies get safe.",
    olderText:
      "You’re allowed to be angry. You’re not allowed to hurt your sibling. I’m stepping in now and I will separate bodies until everyone is safe.",
  },
  {
    id: 11,
    title: "Running off with siblings or getting too silly together",
    category: "Conflict",
    tags: ["siblings", "running", "containment"],
    youngerText:
      "I see silly energy building. I won’t let things get out of control. If bodies keep running away, I will hold hands or separate bodies to help everyone reset.",
    olderText:
      "Things are getting too wild. I won’t let the game get out of control. If it keeps going, I will separate the game and help everyone reset.",
  },
  {
    id: 12,
    title: "Talking back – ‘shut up’ or ‘I hate you’",
    category: "Conflict",
    tags: ["talking back", "respect", "anger"],
    youngerText:
      "Those words tell me you’re very angry. I won’t stay in a conversation with hurtful words. I’m stepping back and I’ll come close again when your words are safe.",
    olderText:
      "I can hear that you’re furious. I won’t keep talking while I’m being spoken to like that. I’m pausing this conversation and I’ll come back when we can use respectful words.",
  },
  {
    id: 13,
    title: "Interrupting while adult is talking",
    category: "Conflict",
    tags: ["interrupting", "communication", "waiting"],
    youngerText:
      "I hear you want to say something. I’m going to finish my sentence, and then I will listen to you.",
    olderText:
      "You have something important to say. I’m finishing this thought first, and then I will give you my attention.",
  },
  {
    id: 14,
    title: "Spitting",
    category: "Conflict",
    tags: ["spitting", "boundary", "safety"],
    youngerText:
      "Your body wants to spit. I won’t let people be spat on. If spitting continues, I will move us to the bathroom where spit belongs.",
    olderText:
      "I can see you’re upset. Spit doesn’t go on people. If it happens again, I will move you to the sink or bathroom.",
  },
  {
    id: 15,
    title: "Negative self-talk – ‘I’m the worst’",
    category: "Conflict",
    tags: ["self-talk", "shame", "support"],
    youngerText:
      "You’re having a hard moment and feeling really upset. I won’t agree that you’re the worst. I will stay with you and help your feelings settle.",
    olderText:
      "You’re feeling really down on yourself right now. I won’t join in with mean words about you. I’ll help you slow down first, and we can talk when your body feels calmer.",
  },
  {
    id: 16,
    title: "Not eating dinner",
    category: "Meals",
    tags: ["food", "meals", "structure"],
    youngerText:
      "You don’t have to eat dinner. This is what’s available right now. The kitchen will close after dinner, and breakfast will be the next meal.",
    olderText:
      "You don’t have to eat this meal. This is what’s on offer tonight. The kitchen will close after dinner, and the next meal will be breakfast.",
  },
  {
    id: 17,
    title: "Separation anxiety with non-preferred parent",
    category: "Connection and Repair",
    tags: ["separation", "connection", "parent preference"],
    youngerText:
      "You want Mum. You’re safe with me right now. I’m staying close and I’ll help your body through this hard feeling.",
    olderText:
      "You wish Mum were the one helping right now. I get that this feels hard. You’re safe with me, and I’m staying with you while the feeling passes.",
  },
  {
    id: 18,
    title: "Repair after yelling",
    category: "Connection and Repair",
    tags: ["repair", "parenting", "after rupture"],
    youngerText:
      "I yelled earlier. That wasn’t okay. You didn’t cause my yelling. I’m working on staying calmer next time.",
    olderText:
      "I want to come back to what happened earlier. I yelled, and that wasn’t okay. You didn’t cause my reaction. I’m working on handling hard moments more calmly.",
  },
  {
    id: 19,
    title: "Step Away",
    category: "Connection and Repair",
    tags: ["triggers", "pause", "adult regulation"],
    youngerText: `Trigger cues for escalation: tight chest, clenched jaw, louder voice, repeating yourself, feeling ignored or disrespected.

Step away script: I’m feeling too upset to help right now. I’m taking a minute and I’ll come back.`,
    olderText: `Trigger cues for escalation: tight chest, clenched jaw, louder voice, repeating yourself, feeling ignored or disrespected.

Step away script: I’m feeling too upset to help right now. I’m taking a minute and I’ll come back.`,
  },
];

const defaultNewCard = {
  title: "",
  category: "Listening",
  youngerText: "",
  olderText: "",
  tags: "",
};

const categoryOptions = [
  "All",
  "Listening",
  "Big Feelings",
  "Transitions",
  "Conflict",
  "Meals",
  "Connection and Repair",
];

function validateStarterCards(cards) {
  cards.forEach((card, index) => {
    if (!card.id || !card.title || !card.category) {
      throw new Error(`Card at index ${index} is missing required metadata.`);
    }
    if (typeof card.youngerText !== "string" || typeof card.olderText !== "string") {
      throw new Error(`Card "${card.title}" must include youngerText and olderText strings.`);
    }
    if (!Array.isArray(card.tags)) {
      throw new Error(`Card "${card.title}" must include tags as an array.`);
    }
  });
}

function Card({ className = "", children }) {
  return <div className={`rounded-3xl bg-white shadow-sm ${className}`}>{children}</div>;
}

function CardHeader({ className = "", children }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={`px-5 pb-5 ${className}`}>{children}</div>;
}

function CardTitle({ className = "", children }) {
  return <h3 className={`font-semibold text-slate-900 ${className}`}>{children}</h3>;
}

function Input({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={`w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 ${className}`}
    />
  );
}

function Button({
  className = "",
  variant = "default",
  size = "default",
  type = "button",
  children,
  ...props
}) {
  const variants = {
    default: "bg-slate-900 text-white hover:bg-slate-800 border border-slate-900",
    outline: "bg-white text-slate-800 hover:bg-slate-50 border border-slate-200",
    secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-100",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-sm",
  };

  return (
    <button
      type={type}
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

function Badge({ className = "", variant = "secondary", children }) {
  const variants = {
    secondary: "bg-slate-100 text-slate-700 border border-slate-100",
    outline: "bg-white text-slate-600 border border-slate-200",
  };

  return (
    <span className={`inline-flex items-center rounded-xl px-3 py-1 text-xs ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

export default function App() {
  validateStarterCards(starterCards);

  const [cards, setCards] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return [...parsed, ...starterCards];
    } catch {
      return starterCards;
    }
  });
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCardId, setSelectedCardId] = useState(starterCards[0].id);
  const [isAdding, setIsAdding] = useState(false);
  const [newCard, setNewCard] = useState(defaultNewCard);

  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesCategory = selectedCategory === "All" || card.category === selectedCategory;
      const haystack =
        `${card.title} ${card.category} ${card.youngerText} ${card.olderText} ${card.tags.join(" ")}`.toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [cards, query, selectedCategory]);

  const selectedCard = filteredCards.find((c) => c.id === selectedCardId) || filteredCards[0] || null;

  useEffect(() => {
    const customOnly = cards.filter((card) => !starterCards.some((starter) => starter.id === card.id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
  }, [cards]);

  useEffect(() => {
    if (selectedCard && selectedCard.id !== selectedCardId) {
      setSelectedCardId(selectedCard.id);
    }
  }, [filteredCards, selectedCard, selectedCardId]);

  const handleAddCard = () => {
    if (!newCard.title.trim() || !newCard.youngerText.trim() || !newCard.olderText.trim()) {
      return;
    }

    const card = {
      id: Date.now(),
      title: newCard.title.trim(),
      category: newCard.category,
      youngerText: newCard.youngerText.trim(),
      olderText: newCard.olderText.trim(),
      tags: newCard.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    setCards((current) => [card, ...current]);
    setSelectedCardId(card.id);
    setNewCard(defaultNewCard);
    setIsAdding(false);
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("All");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 rounded-3xl border border-amber-200 bg-amber-50 p-4 text-slate-800 shadow-sm"
        >
          <div className="text-sm font-medium uppercase tracking-wide text-amber-800">Parent reset</div>
          <div className="mt-1 text-lg font-semibold md:text-xl">
            My child isn’t giving me a hard time — they’re having a hard time.
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-slate-500">
              <BookOpen className="h-4 w-4" />
              <span className="text-sm">Boundary cards</span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              Boundary Cards
            </h1>
            <p className="mt-1 text-sm text-slate-600 md:text-base">
              Search by situation, browse by category, and keep calm, sturdy scripts ready on your phone.
            </p>
          </div>

          <Button onClick={() => setIsAdding((value) => !value)}>
            {isAdding ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {isAdding ? "Close" : "Add card"}
          </Button>
        </motion.div>

        {isAdding && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Add a new card</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                <Input
                  placeholder="Situation title"
                  value={newCard.title}
                  onChange={(e) => setNewCard({ ...newCard, title: e.target.value })}
                />

                <div>
                  <div className="mb-2 text-sm font-medium text-slate-600">Category</div>
                  <div className="flex flex-wrap gap-2">
                    {categoryOptions
                      .filter((category) => category !== "All")
                      .map((category) => (
                        <Button
                          key={category}
                          type="button"
                          variant={newCard.category === category ? "default" : "outline"}
                          size="sm"
                          onClick={() => setNewCard({ ...newCard, category })}
                        >
                          {category}
                        </Button>
                      ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <textarea
                    className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400"
                    placeholder="Younger children script"
                    value={newCard.youngerText}
                    onChange={(e) => setNewCard({ ...newCard, youngerText: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2">
                  <textarea
                    className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400"
                    placeholder="Older children script"
                    value={newCard.olderText}
                    onChange={(e) => setNewCard({ ...newCard, olderText: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2">
                  <Input
                    placeholder="Tags separated by commas"
                    value={newCard.tags}
                    onChange={(e) => setNewCard({ ...newCard, tags: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2 flex gap-2">
                  <Button onClick={handleAddCard}>Save card</Button>
                  <Button variant="outline" onClick={() => setNewCard(defaultNewCard)}>
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
          <Card className="order-1">
            <CardHeader className="space-y-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search situation, script, or tag"
                  className="pl-9"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                  <ListFilter className="h-4 w-4" />
                  Categories
                </div>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>{filteredCards.length} cards</span>
                <button onClick={clearFilters} className="font-medium text-slate-700 hover:text-slate-900">
                  Clear filters
                </button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="max-h-[320px] space-y-2 overflow-auto pr-1 lg:max-h-[560px]">
                {filteredCards.map((card) => {
                  const active = selectedCard?.id === card.id;
                  return (
                    <button
                      key={card.id}
                      onClick={() => setSelectedCardId(card.id)}
                      className={`w-full rounded-2xl border p-3 text-left transition ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="font-medium">{card.title}</div>
                      <div className={`mt-1 text-xs ${active ? "text-white/80" : "text-slate-500"}`}>
                        {card.category}
                      </div>
                    </button>
                  );
                })}

                {filteredCards.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                    No cards match your search.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="order-2">
            <Card className="min-h-[420px]">
              <CardContent className="p-6 md:p-8">
                {selectedCard ? (
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{selectedCard.category}</Badge>
                      {selectedCard.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                      {selectedCard.title}
                    </h2>

                    {selectedCard.title === "Step Away" ? (
                      <div className="mt-8 rounded-[28px] border border-slate-200 bg-slate-50 p-6 md:p-8">
                        <p className="whitespace-pre-line text-lg leading-8 text-slate-800 md:text-2xl md:leading-10">
                          {selectedCard.youngerText}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-8 space-y-4">
                        <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 md:p-8">
                          <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                            Younger children
                          </div>
                          <p className="text-lg leading-8 text-slate-800 md:text-2xl md:leading-10">
                            {selectedCard.youngerText}
                          </p>
                        </div>

                        <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 md:p-8">
                          <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                            Older children
                          </div>
                          <p className="text-lg leading-8 text-slate-800 md:text-2xl md:leading-10">
                            {selectedCard.olderText}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex min-h-[320px] items-center justify-center text-slate-500">
                    Select a card to view it.
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
