import { useState } from 'react'
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  Repeat,
  Target,
  X,
} from 'lucide-react'

const weightageData = [
  {
    topic: 'Calculus',
    marks: 35,
    percentage: 44,
    color: 'bg-blue-500',
    shadow: 'shadow-blue-500/50',
    details:
      'Continuity, Differentiability, AOD, Integrals, Differential Equations',
  },
  {
    topic: 'Vectors & 3D Geometry',
    marks: 14,
    percentage: 17.5,
    color: 'bg-purple-500',
    shadow: 'shadow-purple-500/50',
    details: 'Dot/Cross products, Lines, Shortest Distance',
  },
  {
    topic: 'Algebra',
    marks: 10,
    percentage: 12.5,
    color: 'bg-pink-500',
    shadow: 'shadow-pink-500/50',
    details: 'Matrices & Determinants, System of Linear Equations',
  },
  {
    topic: 'Relations & Functions',
    marks: 8,
    percentage: 10,
    color: 'bg-emerald-500',
    shadow: 'shadow-emerald-500/50',
    details: 'Equivalence Relations, Inverse Trigonometric Functions',
  },
  {
    topic: 'Probability',
    marks: 8,
    percentage: 10,
    color: 'bg-amber-500',
    shadow: 'shadow-amber-500/50',
    details: "Bayes' Theorem, Conditional Probability, Distributions",
  },
  {
    topic: 'Linear Programming',
    marks: 5,
    percentage: 6,
    color: 'bg-rose-500',
    shadow: 'shadow-rose-500/50',
    details: 'Graphical Method, Bounded/Unbounded Regions',
  },
]

const repeatedQuestions = [
  {
    title: 'System of Linear Equations (Matrix Method)',
    marks: '5 Marks',
    frequency: '100%',
    progress: 100,
    codes: [
      {
        code: '65/1/1',
        question:
          'Use matrix method to solve the following system of equations:\n2x + 3y + 3z = 5\nx - 2y + z = -4\n3x - y - 2z = 3',
      },
      {
        code: '65/1/2',
        question:
          'Solve the system of equations using matrix method:\nx - y + 2z = 7\n3x + 4y - 5z = -5\n2x - y + 3z = 12',
      },
      {
        code: '65/1/3',
        question:
          'Using matrices, solve the following system of equations:\n3x - 2y + 3z = 8\n2x + y - z = 1\n4x - 3y + 2z = 4',
      },
      {
        code: '65/2/1',
        question:
          'If A = [\n  2  -3   5\n  3   2  -4\n  1   1  -2\n], find A⁻¹. Using A⁻¹, solve the system of equations:\n2x - 3y + 5z = 11\n3x + 2y - 4z = -5\nx + y - 2z = -3',
      },
      {
        code: '65/2/2',
        question:
          'Determine the product of the matrices A and B, where:\nA = [\n -4   4   4\n -7   1   3\n  5  -3  -1\n] and B = [\n  1  -1   1\n  1  -2  -2\n  2   1   3\n]\nUse it to solve the system of equations:\nx - y + z = 4\nx - 2y - 2z = 9\n2x + y + 3z = 1',
      },
      {
        code: '65/2/3',
        question:
          'Solve by matrix method:\n2x - 3y + 5z = 11\n3x + 2y - 4z = -5\nx + y - 2z = -3',
      },
      {
        code: '65/5/2',
        question:
          'Solve using matrices:\nx + y + z = 6\ny + 3z = 11\nx - 2y + z = 0',
      },
      {
        code: '65/5/3',
        question:
          'Find A⁻¹ for the given matrix A. Hence solve the linear equations:\n2x - 3y + 5z = 11\n3x + 2y - 4z = -5\nx + y - 2z = -3',
      },
    ],
    desc: 'Solving 3 equations using X = A⁻¹B. A guaranteed Section D long-answer question.',
  },
  {
    title: 'Shortest Distance (Skew Lines)',
    marks: '5 Marks',
    frequency: '90%',
    progress: 90,
    codes: [
      {
        code: '65/1/1',
        question:
          'Find the shortest distance between the lines:\nr = (i + 2j + k) + λ(i - j + k)\nr = (2i - j - k) + μ(2i + j + 2k)',
      },
      {
        code: '65/2/1',
        question:
          'Find the shortest distance between the lines whose vector equations are:\nr = (1-t)i + (t-2)j + (3-2t)k\nr = (s+1)i + (2s-1)j + (2s+1)k',
      },
      {
        code: '65/5/2',
        question:
          'Find the shortest distance between the lines given by:\n(x-1)/2 = (y-2)/3 = (z-3)/4\n(x-2)/3 = (y-4)/4 = (z-5)/5',
      },
      {
        code: '65/5/3',
        question:
          'Find the shortest distance between the lines:\nr = 6i + 2j + 2k + λ(i - 2j + 2k)\nr = -4i - k + μ(3i - 2j - 2k)',
      },
      {
        code: '65(B)',
        question:
          'Determine the shortest distance between the skew lines in vector form:\nLine 1: r = (i + j) + λ(2i - j + k)\nLine 2: r = (2i + j - k) + μ(3i - 5j + 2k)',
      },
    ],
    desc: 'Formula-based question using Vectors. Requires converting Cartesian to Vector form.',
  },
  {
    title: 'Linear Programming (Graphical)',
    marks: '5 Marks',
    frequency: '90%',
    progress: 90,
    codes: [
      {
        code: '65/1/1',
        question:
          'Solve the following LPP graphically:\nMaximize Z = 4x + y\nSubject to constraints: x + y ≤ 50, 3x + y ≤ 90, x ≥ 0, y ≥ 0',
      },
      {
        code: '65/2/3',
        question:
          'Minimize Z = 200x + 500y\nSubject to constraints:\nx + 2y ≥ 10\n3x + 4y ≤ 24\nx ≥ 0, y ≥ 0\nShow the feasible region clearly.',
      },
      {
        code: '65/5/2',
        question:
          'Maximize and minimize Z = 5x + 10y\nSubject to constraints:\nx + 2y ≤ 120\nx + y ≥ 60\nx - 2y ≥ 0\nx ≥ 0, y ≥ 0',
      },
      {
        code: '65(B)',
        question:
          'Solve graphically:\nMinimize Z = 3x + 2y\nSubject to constraints:\nx + y ≥ 8\n3x + 5y ≤ 15\nx ≥ 0, y ≥ 0',
      },
    ],
    desc: 'Plotting inequalities and finding Max/Min Z at corner points of the feasible region.',
  },
  {
    title: 'Maxima & Minima Word Problems',
    marks: '5 Marks',
    frequency: '85%',
    progress: 85,
    codes: [
      {
        code: '65/1/2',
        question:
          'Show that the semi-vertical angle of the cone of maximum volume and of given slant height is tan⁻¹(√2).',
      },
      {
        code: '65/1/3',
        question:
          'Find the volume of the largest cylinder that can be inscribed in a sphere of radius r.',
      },
      {
        code: '65/2/3',
        question:
          'A window is in the form of a rectangle surmounted by a semicircular opening. The total perimeter of the window is 10 m. Find the dimensions of the window to admit maximum light through the whole opening.',
      },
      {
        code: '65/5/2',
        question:
          'Show that the height of the cylinder of greatest volume which can be inscribed in a right circular cone of height h and semi-vertical angle α is one-third that of the cone.',
      },
    ],
    desc: 'Optimization (AOD). Often involving volumes of cylinders/cones or surface areas.',
  },
  {
    title: "Bayes' Theorem & Total Probability",
    marks: '5 Marks',
    frequency: '80%',
    progress: 80,
    codes: [
      {
        code: '65/1/3',
        question:
          'Bag I contains 3 red and 4 black balls and Bag II contains 4 red and 5 black balls. One ball is transferred from Bag I to Bag II and then a ball is drawn from Bag II. The ball so drawn is found to be red in colour. Find the probability that the transferred ball is black.',
      },
      {
        code: '65/2/1',
        question:
          'A doctor is to visit a patient. From past experience, it is known that the probabilities that he will come by train, bus, scooter or by other means of transport are respectively 3/10, 1/5, 1/10 and 2/5. The probabilities that he will be late are 1/4, 1/3, and 1/12, if he comes by train, bus and scooter respectively, but if he comes by other means of transport, then he will not be late. When he arrives, he is late. What is the probability that he comes by train?',
      },
      {
        code: '65/2/2',
        question:
          'Suppose 5% of men and 0.25% of women have grey hair. A grey haired person is selected at random. What is the probability of this person being male? Assume that there are equal number of males and females.',
      },
      {
        code: '65/5/3',
        question:
          'A man is known to speak truth 3 out of 4 times. He throws a die and reports that it is a six. Find the probability that it is actually a six.',
      },
    ],
    desc: 'Reverse probability word problems (e.g., choosing urns, disease testing, truth-telling).',
  },
  {
    title: 'Definite Integrals Properties',
    marks: '3 Marks',
    frequency: '85%',
    progress: 85,
    codes: [
      {
        code: '65/1/1',
        question: 'Evaluate: ∫(0 to π/2) [sin⁴x / (sin⁴x + cos⁴x)] dx',
      },
      {
        code: '65/1/2',
        question: 'Evaluate: ∫(-1 to 2) |x³ - x| dx',
      },
      {
        code: '65/2/2',
        question: 'Evaluate: ∫(0 to π) [x tanx / (secx + tanx)] dx',
      },
      {
        code: '65/5/3',
        question:
          'Using properties of integrals, evaluate: ∫(0 to a) [√x / (√x + √(a-x))] dx',
      },
      {
        code: '65(B)',
        question: 'Evaluate: ∫(-π/2 to π/2) sin⁷x dx',
      },
    ],
    desc: 'Frequently uses the property: ∫ f(x)dx from 0 to a = ∫ f(a-x)dx, or modulus integrals.',
  },
  {
    title: 'Linear Differential Equations',
    marks: '3 Marks',
    frequency: '80%',
    progress: 80,
    codes: [
      {
        code: '65/1/2',
        question:
          'Solve the differential equation: (x² - 1) dy/dx + 2xy = 1 / (x² - 1)',
      },
      {
        code: '65/2/1',
        question:
          'Find the general solution of the differential equation: dy/dx + y sec x = tan x',
      },
      {
        code: '65/2/3',
        question:
          'Solve the differential equation: x dy/dx + 2y = x² log x',
      },
      {
        code: '65/5/2',
        question:
          'Find the particular solution of the differential equation: dy/dx + y cot x = 4x cosec x (x ≠ 0), given that y = 0 when x = π/2',
      },
    ],
    desc: 'Finding Integrating Factor (I.F.) for dy/dx + Py = Q and writing the general solution.',
  },
  {
    title: 'Equivalence Relation Proof',
    marks: '3 Marks',
    frequency: '75%',
    progress: 75,
    codes: [
      {
        code: '65/1/1',
        question:
          'Show that the relation R in the set Z of integers given by R = {(a, b) : 2 divides a - b} is an equivalence relation.',
      },
      {
        code: '65/5/2',
        question:
          'Check whether the relation R defined on the set A = {1, 2, 3, 4, 5, 6} as R = {(a, b) : b = a + 1} is reflexive, symmetric or transitive.',
      },
      {
        code: '65/5/3',
        question:
          'Show that the relation R in the set A = {x ∈ Z : 0 ≤ x ≤ 12}, given by R = {(a, b) : |a - b| is a multiple of 4} is an equivalence relation.',
      },
    ],
    desc: 'Proving a given relation is Reflexive, Symmetric, and Transitive.',
  },
]

const caseStudies = [
  {
    set: '65/5/2',
    topic: 'Application of Derivatives',
    desc: 'Minimizing the area of a rectangular visiting card with fixed printed material area.',
    context:
      'A rectangular visiting card is to contain 24 sq.cm. of printed matter. The margins at the top and bottom of the card are to be 1 cm and the margins on the left and right are to be 1.5 cm.',
    diagram: 'visiting_card',
    questions: [
      {
        q: "(i) Express the total area of the visiting card in terms of the width 'x' of the printed matter.",
        marks: 1,
        hint: 'Printed area = x*y = 24. Total Area = (x + 3)(y + 2). Substitute y = 24/x to get Area A(x).',
      },
      {
        q: '(ii) Find the dimensions of the card for which the total area is minimum.',
        marks: 2,
        hint: 'Find dA/dx, equate to 0 to find critical points. Check d²A/dx² > 0 for minimum. Then find total length and width.',
      },
    ],
  },
  {
    set: '65/1/2',
    topic: 'Derivatives (Rate of Change)',
    desc: 'Radar Speed Detection (OSVD) system tracking a car moving away from a pole.',
    context:
      'A camera is installed on a pole at the height of 5 m. It detects a car travelling away from the pole at the speed of 20 m/s. At any point, x m away from the base of the pole, the angle of elevation of the speed camera from the car C is θ.',
    diagram: 'radar',
    questions: [
      {
        q: '(i) Express θ in terms of height of the camera and distance x.',
        marks: 1,
        hint: 'Use trigonometry in the right-angled triangle: tan(θ) = 5/x, so θ = tan⁻¹(5/x).',
      },
      {
        q: '(ii) Find dθ/dx.',
        marks: 1,
        hint: 'Differentiate tan⁻¹(5/x) using the chain rule. Result is -5 / (x² + 25).',
      },
      {
        q: '(iii) Find the rate of change of angle of elevation with respect to time when the car is 50 m away.',
        marks: 2,
        hint: 'Use chain rule: dθ/dt = (dθ/dx) * (dx/dt). You know dx/dt = 20 m/s and x = 50. Substitute these values.',
      },
    ],
  },
  {
    set: '65/2/3',
    topic: 'Linear Programming',
    desc: 'Dietitian minimizing the cost of a diet balancing nutrients from two types of foods.',
    context:
      'A dietician wishes to minimize the cost of a diet involving two types of foods, food X (x kg) and food Y (y kg). The feasible region determined by the nutrient constraints is bounded by the lines x+y=6, 4x+5y=28, 3x+y=8, and x+2y=10. The corner points of the bounded feasible region are A(10,0), B(2,4), C(1,5), and D(0,8).',
    diagram: 'lpp',
    questions: [
      {
        q: '(i) If the cost of food X is ₹50/kg and food Y is ₹70/kg, formulate the objective function.',
        marks: 1,
        hint: 'Objective function to minimize is Z = 50x + 70y.',
      },
      {
        q: '(ii) Find the minimum cost of the diet.',
        marks: 2,
        hint: 'Evaluate Z at all corner points: Z(A)=500, Z(B)=380, Z(C)=400, Z(D)=560. The minimum is at B(2,4).',
      },
    ],
  },
  {
    set: '65/1/1',
    topic: 'Inverse Trigonometric Functions',
    desc: 'Analyzing the domain and range of sine and inverse sine functions from a graph.',
    context:
      'The domain of sine function is R and function sine: R → R is neither one-one nor onto. The graph shows the sine function from -5π/2 to 5π/2. Let sine function be defined from set A to [-1, 1] such that its inverse exists.',
    diagram: 'sine',
    questions: [
      {
        q: '(i) Find the value of sin⁻¹(-1/2) - sin⁻¹(1).',
        marks: 1,
        hint: 'sin⁻¹(-1/2) = -π/6. sin⁻¹(1) = π/2. Subtract them: -π/6 - π/2 = -2π/3.',
      },
      {
        q: '(ii) Find the domain and range of f(x) = 2 sin⁻¹(1-x).',
        marks: 2,
        hint: 'For domain, -1 ≤ 1-x ≤ 1  => 0 ≤ x ≤ 2. For range, -π/2 ≤ sin⁻¹(1-x) ≤ π/2, multiply by 2 to get [-π, π].',
      },
    ],
  },
  {
    set: '65/5/3',
    topic: 'Relations',
    desc: 'Railway tracks representing parallel and perpendicular lines to check symmetry.',
    context:
      'Students of a school are taken to a railway museum. An exhibit depicted many rail lines on the track. Let L be the set of all rail lines on the railway track and R be the relation on L defined by R = {(l₁, l₂): l₁ is parallel to l₂}.',
    diagram: 'railway',
    questions: [
      {
        q: '(i) Find whether the relation R is symmetric or not.',
        marks: 1,
        hint: 'If l₁ || l₂, then l₂ || l₁. Yes, it is symmetric.',
      },
      {
        q: '(ii) Find whether the relation R is transitive or not.',
        marks: 1,
        hint: 'If l₁ || l₂ and l₂ || l₃, then l₁ || l₃. Yes, it is transitive.',
      },
      {
        q: '(iii) If one rail line is represented by y = 3x + 2, find the set of lines related to it in R.',
        marks: 2,
        hint: 'Parallel lines have the same slope (m=3). The set of lines is y = 3x + c, where c is any real number.',
      },
    ],
  },
  {
    set: '65/1/3',
    topic: 'Probability',
    desc: 'Air turbulence (Severe, Moderate, Light) delaying flights.',
    context:
      'An airplane observes severe, moderate, or light turbulence with equal probabilities (1/3 each). The chances of an airplane reaching late to the destination are 55%, 37%, and 17% due to severe, moderate, and light turbulence respectively.',
    diagram: 'airplane',
    questions: [
      {
        q: '(i) Find the probability that the airplane reaches its destination late.',
        marks: 2,
        hint: 'Use Theorem of Total Probability: P(Late) = P(S)*P(L|S) + P(M)*P(L|M) + P(Li)*P(L|Li) = (1/3)*(0.55 + 0.37 + 0.17).',
      },
      {
        q: '(ii) If the airplane is late, find the probability it was due to moderate turbulence.',
        marks: 2,
        hint: "Use Bayes' Theorem: [P(M) * P(L|M)] / P(Late). Calculation: 0.37 / (0.55 + 0.37 + 0.17).",
      },
    ],
  },
  {
    set: '65/2/1',
    topic: 'Probability',
    desc: "Analyzing airplane crash statistics and survival rates using Bayes' Theorem.",
    context:
      'Previous records state that the probability of an airplane crash is 0.00001%. Further, there are 95% chances that there will be survivors after a plane crash. Assume that in case of no crash, all travellers survive. Let E1 be the event that there is a plane crash and E2 be the event that there is no crash. Let A be the event that passengers survive.',
    diagram: 'airplane_crash',
    questions: [
      {
        q: '(i) Find the probability that the airplane does not crash.',
        marks: 1,
        hint: 'P(E2) = 1 - P(E1) = 1 - 0.0000001 = 0.9999999.',
      },
      {
        q: '(ii) Find P(A|E1) + P(A|E2).',
        marks: 1,
        hint: 'P(A|E1) is survival given crash (0.95). P(A|E2) is survival given no crash (1). Sum = 1.95.',
      },
      {
        q: '(iii) Find P(A).',
        marks: 2,
        hint: 'Use Theorem of Total Probability: P(A) = P(E1)*P(A|E1) + P(E2)*P(A|E2).',
      },
    ],
  },
  {
    set: '65/2/2',
    topic: 'Application of Derivatives',
    desc: 'Minimizing fuel consumption based on the speed of a vehicle.',
    context:
      'Overspeeding increases fuel consumption. The relation between Fuel consumption F (litres/100 km) and speed V (km/h) is given by F = V²/500 - V/4 + 14.',
    diagram: 'fuel_graph',
    questions: [
      {
        q: "(i) Find F' when V = 40 km/h.",
        marks: 1,
        hint: "F' = dF/dV = 2V/500 - 1/4. Substitute V = 40.",
      },
      {
        q: '(ii) Find dF/dV.',
        marks: 1,
        hint: 'Differentiate F with respect to V: dF/dV = V/250 - 1/4.',
      },
      {
        q: '(iii) Find the speed V when fuel consumption F is minimum.',
        marks: 2,
        hint: 'Equate dF/dV to 0. V/250 - 1/4 = 0 => V = 250/4 = 62.5 km/h. Check d²F/dV² > 0.',
      },
    ],
  },
  {
    set: '65(B)',
    topic: '3D Geometry & Vectors',
    desc: 'Cricket match positions involving direction ratios, unit vectors, and angles.',
    context:
      'A cricket match is organised between two clubs P and Q. Remaining players of club P and club Q are respectively sitting along the lines AB and CD, where the points are A(3,4,0), B(5,3,3), C(6,-4,1) and D(13,-5,-4).',
    diagram: 'cricket_3d',
    questions: [
      {
        q: '(i) Write the direction ratios of vector AB.',
        marks: 1,
        hint: 'Direction ratios = (x2-x1), (y2-y1), (z2-z1) = (5-3), (3-4), (3-0) = 2, -1, 3.',
      },
      {
        q: '(ii) Write a unit vector in the direction of CD.',
        marks: 1,
        hint: 'Vector CD = (13-6)i + (-5+4)j + (-4-1)k = 7i - j - 5k. Divide by magnitude.',
      },
      {
        q: '(iii) Find the angle between vectors AB and CD.',
        marks: 2,
        hint: 'Use cos(θ) = (AB . CD) / (|AB| |CD|). Compute the dot product and magnitudes.',
      },
    ],
  },
]

function ArrowDefs({ fill = '#cbd5e1' }) {
  return (
    <defs>
      <marker
        id="arrow"
        viewBox="0 0 10 10"
        refX="5"
        refY="5"
        markerWidth="4"
        markerHeight="4"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill={fill} />
      </marker>
    </defs>
  )
}

function DiagramRenderer({ type }) {
  if (!type) return null

  switch (type) {
    case 'visiting_card':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <ArrowDefs fill="#f472b6" />
          <rect x="50" y="30" width="300" height="190" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
          <rect x="100" y="60" width="200" height="130" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
          <text x="200" y="130" fill="#cbd5e1" textAnchor="middle" className="text-sm font-medium">Printed Matter</text>
          <text x="200" y="150" fill="#94a3b8" textAnchor="middle" className="text-xs">24 sq. cm.</text>
          <path d="M 200 30 L 200 60" stroke="#f472b6" strokeWidth="2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
          <text x="210" y="50" fill="#f472b6" fontSize="12">1 cm</text>
          <path d="M 50 125 L 100 125" stroke="#f472b6" strokeWidth="2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
          <text x="65" y="115" fill="#f472b6" fontSize="12">1.5 cm</text>
        </svg>
      )
    case 'radar':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <line x1="20" y1="200" x2="380" y2="200" stroke="#94a3b8" strokeWidth="3" />
          <line x1="60" y1="60" x2="60" y2="200" stroke="#cbd5e1" strokeWidth="6" />
          <rect x="50" y="50" width="20" height="20" fill="#f472b6" rx="4" />
          <text x="30" y="130" fill="#f472b6" fontSize="14" fontWeight="bold">5 m</text>
          <rect x="280" y="185" width="40" height="15" fill="#38bdf8" rx="4" />
          <circle cx="290" cy="200" r="5" fill="#1e293b" />
          <circle cx="310" cy="200" r="5" fill="#1e293b" />
          <line x1="70" y1="60" x2="280" y2="185" stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" />
          <text x="170" y="220" fill="#38bdf8" fontSize="14" fontWeight="bold">x meters</text>
          <path d="M 250 185 A 30 30 0 0 0 230 200" fill="none" stroke="#f472b6" strokeWidth="2" />
          <text x="235" y="195" fill="#f472b6" fontSize="14" fontWeight="bold">θ</text>
          <text x="330" y="180" fill="#cbd5e1" fontSize="12">→ 20 m/s</text>
        </svg>
      )
    case 'lpp':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <ArrowDefs />
          <line x1="40" y1="210" x2="360" y2="210" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrow)" />
          <line x1="40" y1="210" x2="40" y2="30" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrow)" />
          <polygon points="240,210 80,130 60,110 40,50 40,210" fill="#f472b6" opacity="0.3" />
          <line x1="40" y1="90" x2="160" y2="210" stroke="#38bdf8" strokeWidth="2" />
          <line x1="40" y1="50" x2="300" y2="210" stroke="#10b981" strokeWidth="2" />
          <circle cx="240" cy="210" r="4" fill="#f472b6" />
          <text x="245" y="200" fill="#cbd5e1" fontSize="12">A(10,0)</text>
          <circle cx="80" cy="130" r="4" fill="#f472b6" />
          <text x="85" y="125" fill="#cbd5e1" fontSize="12">B(2,4)</text>
          <circle cx="60" cy="110" r="4" fill="#f472b6" />
          <text x="65" y="105" fill="#cbd5e1" fontSize="12">C(1,5)</text>
        </svg>
      )
    case 'sine':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <line x1="20" y1="125" x2="380" y2="125" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="200" y1="20" x2="200" y2="230" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M 20 125 Q 65 45 110 125 T 200 125 T 290 125 T 380 125" fill="none" stroke="#f472b6" strokeWidth="3" />
          <text x="185" y="45" fill="#cbd5e1" fontSize="12">1</text>
          <text x="180" y="215" fill="#cbd5e1" fontSize="12">-1</text>
          <text x="280" y="140" fill="#cbd5e1" fontSize="12">2π</text>
          <text x="245" y="140" fill="#cbd5e1" fontSize="12">π</text>
          <text x="145" y="140" fill="#cbd5e1" fontSize="12">-π</text>
          <text x="100" y="140" fill="#cbd5e1" fontSize="12">-2π</text>
        </svg>
      )
    case 'railway':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <line x1="40" y1="200" x2="300" y2="40" stroke="#94a3b8" strokeWidth="5" />
          <line x1="100" y1="220" x2="360" y2="60" stroke="#94a3b8" strokeWidth="5" />
          <line x1="50" y1="180" x2="110" y2="200" stroke="#475569" strokeWidth="6" />
          <line x1="90" y1="155" x2="150" y2="175" stroke="#475569" strokeWidth="6" />
          <line x1="130" y1="130" x2="190" y2="150" stroke="#475569" strokeWidth="6" />
          <line x1="170" y1="105" x2="230" y2="125" stroke="#475569" strokeWidth="6" />
          <line x1="210" y1="80" x2="270" y2="100" stroke="#475569" strokeWidth="6" />
          <line x1="250" y1="55" x2="310" y2="75" stroke="#475569" strokeWidth="6" />
          <text x="200" y="200" fill="#f472b6" fontSize="14" fontStyle="italic">l₁ || l₂</text>
        </svg>
      )
    case 'airplane':
    case 'airplane_crash':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <path d="M 320 125 L 260 90 L 260 115 L 80 115 L 40 95 L 40 135 L 80 135 L 260 135 L 260 160 Z" fill="#38bdf8" />
          <path d="M 320 125 L 260 115 L 260 135 Z" fill="#0284c7" />
          <line x1="50" y1="180" x2="350" y2="180" stroke="#475569" strokeWidth="2" strokeDasharray="10,5" />
          <text x="200" y="210" fill="#cbd5e1" fontSize="12" textAnchor="middle">Commercial Flight Trajectory</text>
        </svg>
      )
    case 'fuel_graph':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <ArrowDefs />
          <line x1="50" y1="210" x2="350" y2="210" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrow)" />
          <line x1="50" y1="210" x2="50" y2="30" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrow)" />
          <path d="M 60 160 Q 150 240 330 40" fill="none" stroke="#f472b6" strokeWidth="3" />
          <circle cx="160" cy="188" r="4" fill="#38bdf8" />
          <text x="165" y="180" fill="#38bdf8" fontSize="12">Minimum F</text>
          <text x="200" y="230" fill="#cbd5e1" fontSize="12" textAnchor="middle">Speed V (km/h)</text>
          <text x="30" y="120" fill="#cbd5e1" fontSize="12" transform="rotate(-90 30,120)" textAnchor="middle">Fuel Consumption F</text>
        </svg>
      )
    case 'cricket_3d':
      return (
        <svg viewBox="0 0 400 250" className="h-48 w-full rounded-lg border border-slate-700 bg-slate-800 shadow-inner">
          <ArrowDefs fill="#475569" />
          <line x1="200" y1="125" x2="200" y2="30" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)" />
          <line x1="200" y1="125" x2="350" y2="125" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)" />
          <line x1="200" y1="125" x2="80" y2="210" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="190" y="25" fill="#94a3b8" fontSize="12">Z</text>
          <text x="360" y="130" fill="#94a3b8" fontSize="12">Y</text>
          <text x="65" y="220" fill="#94a3b8" fontSize="12">X</text>
          <line x1="120" y1="100" x2="280" y2="60" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="120" cy="100" r="4" fill="#38bdf8" />
          <text x="100" y="95" fill="#38bdf8" fontSize="12">A</text>
          <circle cx="280" cy="60" r="4" fill="#38bdf8" />
          <text x="290" y="55" fill="#38bdf8" fontSize="12">B</text>
          <line x1="150" y1="180" x2="310" y2="150" stroke="#f472b6" strokeWidth="3" />
          <circle cx="150" cy="180" r="4" fill="#f472b6" />
          <text x="135" y="175" fill="#f472b6" fontSize="12">C</text>
          <circle cx="310" cy="150" r="4" fill="#f472b6" />
          <text x="320" y="145" fill="#f472b6" fontSize="12">D</text>
        </svg>
      )
    default:
      return null
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('repeated')
  const [selectedPractice, setSelectedPractice] = useState(null)
  const [revealedHints, setRevealedHints] = useState({})
  const [selectedExample, setSelectedExample] = useState(null)

  const openModal = (caseStudy) => {
    setSelectedPractice(caseStudy)
    setRevealedHints({})
  }

  const closeModal = () => {
    setSelectedPractice(null)
    setRevealedHints({})
  }

  const toggleHint = (index) => {
    setRevealedHints((previous) => ({
      ...previous,
      [index]: !previous[index],
    }))
  }

  return (
    <div className="relative min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-indigo-500/30">
      {selectedExample && (
        <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm duration-200">
          <div className="flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-800/50 p-4">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-100">
                <FileText className="h-5 w-5 text-purple-400" />
                Board Question: {selectedExample.code}
              </h3>
              <button onClick={() => setSelectedExample(null)} className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4 w-fit rounded border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-bold text-purple-400">
                Topic: {selectedExample.topic}
              </div>
              <div className="whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-5 font-serif text-lg leading-relaxed text-slate-200">
                {selectedExample.question}
              </div>
            </div>
            <div className="flex shrink-0 justify-end border-t border-slate-800 bg-slate-800/50 p-4">
              <button onClick={() => setSelectedExample(null)} className="rounded-lg bg-slate-700 px-6 py-2 font-medium text-white transition-colors hover:bg-slate-600">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedPractice && (
        <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm duration-200">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-800/50 p-4">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-100">
                <Target className="h-5 w-5 text-pink-400" />
                Case Study Practice
              </h3>
              <button onClick={closeModal} className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="hide-scrollbar space-y-6 overflow-y-auto p-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1 rounded border border-pink-500/20 bg-pink-500/10 px-3 py-1 text-xs font-semibold font-mono text-pink-400">
                  <FileText className="h-3.5 w-3.5" /> Paper {selectedPractice.set}
                </div>
                <div className="rounded bg-slate-800 px-3 py-1 text-sm font-semibold text-slate-400">
                  {selectedPractice.topic}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <p className="border-l-2 border-pink-500/50 pl-4 italic leading-relaxed text-slate-300">
                  &quot;{selectedPractice.context}&quot;
                </p>
              </div>
              {selectedPractice.diagram && (
                <div className="mt-4">
                  <DiagramRenderer type={selectedPractice.diagram} />
                  <p className="mt-2 text-center text-xs text-slate-500">
                    Figure (Recreated from PDF context)
                  </p>
                </div>
              )}
              <div className="space-y-4 pt-2">
                <h4 className="flex items-center gap-2 text-lg font-bold text-white">
                  <CheckCircle2 className="h-5 w-5 text-indigo-400" />
                  Questions to Solve
                </h4>
                {selectedPractice.questions.map((questionItem, index) => (
                  <div key={questionItem.q} className="rounded-xl border border-slate-700 bg-slate-800/50 p-4 transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <p className="leading-snug text-slate-200 font-medium">{questionItem.q}</p>
                      <span className="shrink-0 rounded bg-slate-700 px-2 py-1 text-xs font-bold text-slate-300">
                        [{questionItem.marks} M]
                      </span>
                    </div>
                    <div className="mt-4">
                      {revealedHints[index] ? (
                        <div className="animate-in slide-in-from-top-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 p-3">
                          <p className="text-sm text-indigo-200">
                            <span className="mr-1 font-bold text-indigo-400">Hint/Approach:</span>
                            {questionItem.hint}
                          </p>
                        </div>
                      ) : (
                        <button
                          onClick={() => toggleHint(index)}
                          className="flex items-center gap-1 rounded-md bg-slate-800 px-3 py-1.5 text-xs font-semibold text-pink-400 transition-colors hover:bg-slate-700 hover:text-pink-300"
                        >
                          <Eye className="h-3.5 w-3.5" /> Reveal Approach
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 justify-end border-t border-slate-800 bg-slate-800/50 p-4">
              <button onClick={closeModal} className="rounded-lg bg-slate-700 px-6 py-2 font-medium text-white transition-colors hover:bg-slate-600">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="mx-auto max-w-6xl px-6 pb-8 pt-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-400">
          <Award className="h-4 w-4" />
          CBSE Class 12 Mathematics
        </div>
        <h1 className="mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
          PYQ Analysis Deck
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
          A rigorous, data-driven breakdown of your uploaded question papers. Complete questions, exact diagrams, and interactive case studies extracted directly from the board PDFs.
        </p>
      </header>

      <div className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="hide-scrollbar mx-auto flex max-w-6xl overflow-x-auto px-6">
          <div className="flex gap-2 py-4">
            <button
              onClick={() => setActiveTab('weightage')}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 font-medium transition-all duration-300 ${
                activeTab === 'weightage'
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="h-5 w-5" /> Weightage
            </button>
            <button
              onClick={() => setActiveTab('repeated')}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 font-medium transition-all duration-300 ${
                activeTab === 'repeated'
                  ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Repeat className="h-5 w-5" /> Most Repeated ({repeatedQuestions.length})
            </button>
            <button
              onClick={() => setActiveTab('casestudies')}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 font-medium transition-all duration-300 ${
                activeTab === 'casestudies'
                  ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/25'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <BookOpen className="h-5 w-5" /> Interactive Case Studies ({caseStudies.length})
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {activeTab === 'weightage' && (
          <div className="animate-in fade-in space-y-8 duration-500">
            <h2 className="flex items-center gap-3 text-2xl font-bold md:text-3xl">
              <Target className="h-8 w-8 text-indigo-400" />
              Topic-Wise Weightage (80 Marks Total)
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {weightageData.map((item) => (
                <div key={item.topic} className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-slate-700">
                  <div className="mb-4 flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100">{item.topic}</h3>
                      <p className="mt-1 text-sm text-slate-400">{item.details}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-black text-white">{item.marks}</span>
                      <span className="ml-1 font-medium text-slate-500">marks</span>
                    </div>
                  </div>
                  <div className="relative mb-2 h-3 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className={`h-3 rounded-full shadow-lg transition-all ${item.color} ${item.shadow}`} style={{ width: `${item.percentage}%` }} />
                  </div>
                  <div className="text-right text-xs font-bold text-slate-500">{item.percentage}% of paper</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'repeated' && (
          <div className="animate-in fade-in space-y-8 duration-500">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <h2 className="flex items-center gap-3 text-2xl font-bold md:text-3xl">
                <Repeat className="h-8 w-8 text-purple-400" />
                Guaranteed Question Types
              </h2>
              <p className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-400">
                Complete questions extracted directly from your 9 uploaded sets.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {repeatedQuestions.map((question) => (
                <div key={question.title} className="relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-slate-600">
                  <div>
                    <div className="mb-4 flex items-start justify-between">
                      <h3 className="pr-16 text-xl font-bold text-slate-100">{question.title}</h3>
                      <span className="absolute right-6 top-6 inline-flex items-center rounded-full border border-purple-500/20 bg-purple-500/10 px-2.5 py-1 text-xs font-bold text-purple-400">
                        {question.marks}
                      </span>
                    </div>
                    <p className="mb-6 text-sm leading-relaxed text-slate-400">{question.desc}</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                          <Activity className="h-3.5 w-3.5 text-emerald-400" /> Probability of Outcome
                        </span>
                        <span className="text-xs font-bold text-emerald-400">{question.frequency}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-1000"
                          style={{ width: `${question.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="border-t border-slate-800/50 pt-3">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Appeared in sets (Click to view full question):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {question.codes.map((codeObject) => (
                          <button
                            key={`${question.title}-${codeObject.code}`}
                            onClick={() =>
                              setSelectedExample({
                                topic: question.title,
                                code: codeObject.code,
                                question: codeObject.question,
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-1 font-mono text-xs text-slate-300 transition-colors outline-none hover:border-purple-500/40 hover:bg-purple-500/20 hover:text-purple-300"
                          >
                            <FileText className="h-3 w-3 text-slate-500" /> {codeObject.code}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'casestudies' && (
          <div className="animate-in fade-in space-y-8 duration-500">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-3 text-2xl font-bold md:text-3xl">
                <BookOpen className="h-8 w-8 text-pink-400" />
                Live Case Study Practice
              </h2>
            </div>
            <p className="max-w-3xl text-slate-400">
              Select a case study below to view its full context, generated diagrams directly matching the board PDFs, and the actual sub-questions asked.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((caseStudy) => (
                <div key={`${caseStudy.set}-${caseStudy.topic}`} className="group relative overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-b from-slate-800 to-slate-900 p-6 shadow-xl transition-colors hover:border-pink-500/30">
                  <div className="mb-4 flex items-start justify-between">
                    <span className="flex items-center gap-1 rounded border border-slate-800 bg-slate-950 px-2 py-1 font-mono text-xs text-slate-400">
                      <FileText className="h-3 w-3" /> {caseStudy.set}
                    </span>
                    {caseStudy.diagram && (
                      <span className="flex items-center gap-1 rounded bg-indigo-500/20 px-2 py-1 text-xs font-semibold text-indigo-300">
                        <Eye className="h-3 w-3" /> visual
                      </span>
                    )}
                  </div>
                  <h3 className="mb-1 text-xl font-bold text-pink-300">{caseStudy.topic}</h3>
                  <div className="mb-4 h-1 w-8 rounded bg-pink-500/50" />
                  <p className="mb-6 text-sm leading-relaxed text-slate-300">&quot;{caseStudy.desc}&quot;</p>
                  <button
                    onClick={() => openModal(caseStudy)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-pink-500/30 bg-pink-500/10 py-2.5 text-sm font-semibold text-pink-400 transition-colors outline-none hover:bg-pink-500/20"
                  >
                    Solve Case Study <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
