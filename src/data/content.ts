export const testimonials = [
  {
    id: "t1",
    name: "Maya Rostami",
    role: "Student, Intermediate Program",
    content:
      "RUKH transformed my understanding of chess. The coaching is patient, insightful, and genuinely tailored to my level.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya",
  },
  {
    id: "t2",
    name: "Daniel Cho",
    role: "Parent, Children's Program",
    content:
      "My daughter loves her lessons. The program balances fun with real learning, and her confidence has grown enormously.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel",
  },
  {
    id: "t3",
    name: "Sofia Ivanova",
    role: "Student, Advanced Training",
    content:
      "The advanced training pushed me to think deeper about every position. I feel ready for tournament play.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia",
  },
];

export const events = [
  {
    id: "e1",
    title: "Spring Open Tournament",
    date: "April 12-14, 2026",
    location: "RUKH Academy Hall",
    type: "tournament",
    description: "A rated open tournament for players of all levels. Prizes in multiple sections.",
  },
  {
    id: "e2",
    title: "Tactics Workshop",
    date: "May 3, 2026",
    location: "Online",
    type: "workshop",
    description: "Intensive tactical pattern recognition with Coach Dmitri.",
  },
  {
    id: "e3",
    title: "Youth Championship",
    date: "May 18, 2026",
    location: "RUKH Academy Hall",
    type: "tournament",
    description: "Annual championship for our children's program students.",
  },
];

export const stats = [
  { label: "common.home", value: "500+", suffix: "Active students" },
].map((s) => ({ label: s.label, value: s.value }));
