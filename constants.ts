import { type Topic, type Homework, type Achievement, type LeaderboardUser } from './types';

export const TOPICS: Topic[] = [
  {
    id: 'biology',
    title: 'Biology Basics',
    description: 'Explore the fundamental concepts of life, from DNA to ecosystems.',
    icon: 'dna',
    color: 'bg-green-500',
    modules: [
      {
        id: 'bio-1',
        title: 'What is Life?',
        content: 'To be considered a living organism, a thing must possess seven key characteristics: organization (being made of cells), metabolism (using energy), homeostasis (maintaining a stable internal environment), growth, reproduction, response to stimuli, and evolution over time. These characteristics separate living beings from non-living matter.',
        quiz: [
          { id: 'q1', questionText: 'Which of the following is NOT a characteristic of all living organisms?', options: ['Metabolism', 'Movement', 'Homeostasis', 'Reproduction'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'The process of maintaining a stable internal environment is called...', options: ['Evolution', 'Metabolism', 'Homeostasis', 'Organization'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'bio-2',
        title: 'The Cell: The Basic Unit of Life',
        content: 'Cell Theory states that all living things are made of cells, cells are the basic unit of life, and all cells come from pre-existing cells. There are two main types of cells: prokaryotic cells, which are simple and lack a nucleus (like bacteria), and eukaryotic cells, which are more complex and have a nucleus and other organelles (like plant and animal cells).',
        quiz: [
          { id: 'q1', questionText: 'Which type of cell does NOT have a nucleus?', options: ['Eukaryotic', 'Prokaryotic', 'Animal Cell', 'Plant Cell'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What does the Cell Theory state?', options: ['All cells are the same size', 'All living things are made of cells', 'Cells can be created from non-living matter', 'Only animals have cells'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'bio-3',
        title: 'A Tour of the Eukaryotic Cell',
        content: 'Eukaryotic cells contain many specialized structures called organelles. The nucleus acts as the cell\'s control center, containing DNA. The mitochondria are the "powerhouses," generating energy. Ribosomes build proteins, and the cell membrane controls what enters and leaves the cell.',
        quiz: [
          { id: 'q1', questionText: 'Which organelle is known as the "powerhouse" of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Cell Membrane'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'What is the primary function of the nucleus?', options: ['Build proteins', 'Generate energy', 'Control cell activities and store DNA', 'Control what enters the cell'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'bio-4',
        title: 'DNA: The Molecule of Heredity',
        content: 'Deoxyribonucleic acid, or DNA, is the molecule that carries the genetic instructions for the development, functioning, growth, and reproduction of all known organisms. Its structure is a double helix, like a twisted ladder, with the "rungs" made of pairs of four chemical bases: A, T, C, and G.',
        quiz: [
          { id: 'q1', questionText: 'What is the shape of a DNA molecule?', options: ['Single strand', 'Circle', 'Double helix', 'Sphere'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'What is the main role of DNA?', options: ['To provide energy', 'To store genetic information', 'To give the cell its shape', 'To break down waste'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'bio-5',
        title: 'Photosynthesis',
        content: 'Photosynthesis is the process plants use to convert light energy into chemical energy. Using sunlight, water, and carbon dioxide, plants create glucose (a sugar that provides energy) and oxygen. This process is essential for most life on Earth, as it produces the oxygen we breathe.',
        quiz: [
          { id: 'q1', questionText: 'What are the three inputs required for photosynthesis?', options: ['Sunlight, oxygen, sugar', 'Water, sunlight, carbon dioxide', 'Oxygen, water, soil', 'Carbon dioxide, sugar, water'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What are the two main products of photosynthesis?', options: ['Water and carbon dioxide', 'Sunlight and energy', 'Glucose and oxygen', 'Soil and nutrients'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'bio-6',
        title: 'Cellular Respiration',
        content: 'Cellular respiration is the process through which cells convert glucose and oxygen into a usable form of energy called ATP (adenosine triphosphate). It\'s the counterpart to photosynthesis. While plants produce glucose, both plants and animals use respiration to unlock the energy stored in it.',
        quiz: [
          { id: 'q1', questionText: 'What is the main purpose of cellular respiration?', options: ['To create glucose', 'To release energy (ATP) from glucose', 'To take in carbon dioxide', 'To produce oxygen'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Where does cellular respiration primarily occur in eukaryotic cells?', options: ['Nucleus', 'Chloroplast', 'Mitochondria', 'Ribosome'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'bio-7',
        title: 'Introduction to Genetics',
        content: 'Genetics is the study of heredity. Gregor Mendel, through his experiments with pea plants, discovered the basic principles of inheritance. Traits are passed down through genes, which can be dominant or recessive. A dominant trait will appear if at least one dominant gene is present, while a recessive trait only appears if two recessive genes are present.',
        quiz: [
          { id: 'q1', questionText: 'If "B" is a dominant gene for brown eyes and "b" is a recessive gene for blue eyes, what eye color will a person with "Bb" genes have?', options: ['Brown', 'Blue', 'Green', 'A mix'], correctAnswerIndex: 0 },
          { id: 'q2', questionText: 'Who is known as the "father of modern genetics"?', options: ['Charles Darwin', 'Albert Einstein', 'Gregor Mendel', 'Isaac Newton'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'bio-8',
        title: 'Introduction to Evolution',
        content: 'Evolution is the process by which species change over generations. The primary mechanism for evolution is natural selection, proposed by Charles Darwin. In any population, there is variation. Individuals with traits better suited to their environment are more likely to survive and reproduce, passing those advantageous traits to their offspring.',
        quiz: [
          { id: 'q1', questionText: 'The process where organisms with favorable traits are more likely to survive and reproduce is called:', options: ['Genetics', 'Homeostasis', 'Natural Selection', 'Metabolism'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'A trait that helps an organism survive in its environment is called an:', options: ['Organelle', 'Adaptation', 'Mutation', 'Selection'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'bio-9',
        title: 'Ecosystems and Biomes',
        content: 'An ecosystem includes all the living (biotic) things in an area, like plants and animals, interacting with all the non-living (abiotic) things, like sunlight, soil, and water. A biome is a large community of vegetation and wildlife adapted to a specific climate. Examples of biomes include deserts, forests, grasslands, and tundras.',
        quiz: [
          { id: 'q1', questionText: 'Which of the following is an abiotic factor in an ecosystem?', options: ['Trees', 'Insects', 'Water', 'Fungi'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Which biome is characterized by very low temperatures and permafrost?', options: ['Desert', 'Rainforest', 'Grassland', 'Tundra'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'bio-10',
        title: 'Food Chains and Food Webs',
        content: 'A food chain shows how energy is transferred from one living organism to another. It starts with a producer (like a plant), which gets energy from the sun. A consumer eats the producer, and another consumer might eat that animal. A food web is more complex and shows many interconnected food chains in an ecosystem.',
        quiz: [
          { id: 'q1', questionText: 'In a food chain, an organism that uses sunlight to make its own food is called a...', options: ['Consumer', 'Decomposer', 'Producer', 'Herbivore'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Which of these correctly represents a simple food chain?', options: ['Sun -> Lion -> Grass', 'Grass -> Grasshopper -> Frog', 'Frog -> Sun -> Insect', 'Mouse -> Fox -> Grass'], correctAnswerIndex: 1 },
        ],
      },
    ],
  },
  {
    id: 'algebra',
    title: 'Algebra Foundations',
    description: 'Learn the essentials of algebraic expressions, equations, and functions.',
    icon: 'algebra',
    color: 'bg-red-500',
    modules: [
      {
        id: 'alg-1',
        title: 'Introduction to Algebra',
        content: 'Algebra is a branch of mathematics that uses letters and symbols to represent numbers and quantities in formulas and equations. A variable is a letter that represents an unknown number (like x). A constant is a number that does not change (like 5). An expression is a combination of variables, constants, and operations (like 2x + 5).',
        quiz: [
          { id: 'q1', questionText: 'In the expression 7y - 3, which part is the variable?', options: ['7', 'y', '3', '-'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'In the expression 4a + 9, which part is the constant?', options: ['4', 'a', '+', '9'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'alg-2',
        title: 'The Real Number System',
        content: 'The real number system includes all possible numbers on the number line. This includes integers (whole numbers and their negatives, like -3, 0, 5), rational numbers (can be expressed as a fraction, like 1/2 or 0.75), and irrational numbers (cannot be expressed as a simple fraction, like π or √2).',
        quiz: [
          { id: 'q1', questionText: 'Which of the following is an irrational number?', options: ['-5', '1/3', '0.25', 'π (Pi)'], correctAnswerIndex: 3 },
          { id: 'q2', questionText: 'To which category does the number -10 belong?', options: ['Integers', 'Only rational numbers', 'Only irrational numbers', 'Positive numbers'], correctAnswerIndex: 0 },
        ],
      },
       {
        id: 'alg-3',
        title: 'Operations with Integers',
        content: 'Mastering operations with positive and negative numbers is key. When multiplying or dividing, if the signs are the same, the result is positive (e.g., -5 * -2 = 10). If the signs are different, the result is negative (e.g., 10 / -2 = -5). For addition, think of a number line: 3 + (-5) means starting at 3 and moving 5 steps to the left, landing on -2.',
        quiz: [
          { id: 'q1', questionText: 'What is the result of (-8) + 3?', options: ['11', '-5', '5', '-11'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What is the result of (-4) * (-6)?', options: ['-24', '24', '-10', '10'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'alg-4',
        title: 'Order of Operations (PEMDAS)',
        content: 'PEMDAS is a rule that tells you the correct sequence of steps for evaluating a math expression. It stands for Parentheses, Exponents, Multiplication and Division (from left to right), and Addition and Subtraction (from left to right). Following this order ensures you get the correct answer.',
        quiz: [
          { id: 'q1', questionText: 'What is the value of 10 - 2 * 4?', options: ['32', '8', '2', '6'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'What is the value of (3 + 2)²?', options: ['10', '11', '25', '13'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'alg-5',
        title: 'Simplifying Expressions',
        content: 'To simplify an algebraic expression, you combine "like terms." Like terms are terms that have the same variable raised to the same power. For example, in the expression 3x + 5 + 2x, the like terms are 3x and 2x. Combining them gives you 5x, so the simplified expression is 5x + 5.',
        quiz: [
          { id: 'q1', questionText: 'Simplify the expression: 7a + 2 + 3a', options: ['12a', '10a + 2', '7a + 5', '12as'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Simplify the expression: 5b + 8 - 2b + 1', options: ['3b + 9', '7b + 9', '3b + 7', '12b'], correctAnswerIndex: 0 },
        ],
      },
      {
        id: 'alg-6',
        title: 'Solving One-Step Equations',
        content: 'To solve an equation for a variable, you need to isolate the variable on one side of the equals sign. You do this by performing the inverse operation on both sides. If the equation is x + 5 = 12, the inverse of adding 5 is subtracting 5. So, you subtract 5 from both sides to get x = 7.',
        quiz: [
          { id: 'q1', questionText: 'Solve for x: x - 9 = 2', options: ['x = 7', 'x = -7', 'x = 11', 'x = 18'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Solve for y: 4y = 20', options: ['y = 16', 'y = 24', 'y = 80', 'y = 5'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'alg-7',
        title: 'Solving Two-Step Equations',
        content: 'Two-step equations require two inverse operations to solve. In general, you undo the addition or subtraction first, and then undo the multiplication or division. For the equation 3x + 4 = 19, you would first subtract 4 from both sides to get 3x = 15. Then, you divide both sides by 3 to get x = 5.',
        quiz: [
          { id: 'q1', questionText: 'Solve for a: 2a + 5 = 11', options: ['a = 8', 'a = 3', 'a = 16', 'a = 6'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Solve for b: b/3 - 1 = 4', options: ['b = 9', 'b = 15', 'b = 5', 'b = 1.5'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'alg-8',
        title: 'Introduction to Inequalities',
        content: 'An inequality compares two values, showing if one is less than (<), greater than (>), less than or equal to (≤), or greater than or equal to (≥) another. You solve them like equations, but with one important rule: if you multiply or divide both sides by a negative number, you must flip the inequality sign.',
        quiz: [
          { id: 'q1', questionText: 'Which inequality represents "x is greater than 10"?', options: ['x < 10', 'x > 10', 'x = 10', 'x ≥ 10'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Solve for x: x + 3 ≤ 8', options: ['x ≥ 5', 'x ≤ 11', 'x = 5', 'x ≤ 5'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'alg-9',
        title: 'Introduction to Functions',
        content: 'A function is a rule that assigns each input value to exactly one output value. We often use the notation f(x) (read "f of x") to represent a function. For example, if the function rule is f(x) = x + 2, it means that for any input x, the output is x + 2. If the input is 3, the output is f(3) = 3 + 2 = 5.',
        quiz: [
          { id: 'q1', questionText: 'If f(x) = 3x, what is f(4)?', options: ['7', '12', '1', '34'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What is the core rule of a function?', options: ['The output is always bigger than the input', 'Each input has exactly one output', 'It must be a straight line', 'It must contain the variable x'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'alg-10',
        title: 'Graphing Linear Equations',
        content: 'A linear equation, when graphed on the coordinate plane, forms a straight line. The coordinate plane has a horizontal x-axis and a vertical y-axis. An equation like y = mx + b is in slope-intercept form, where \'m\' is the slope (rise over run) and \'b\' is the y-intercept (where the line crosses the y-axis).',
        quiz: [
          { id: 'q1', questionText: 'In the equation y = 2x + 3, what is the y-intercept?', options: ['2', 'x', '3', 'y'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'A point on the coordinate plane is represented by an ordered pair like...', options: ['(x, y)', '(y, x)', '[x, y]', '<x, y>'], correctAnswerIndex: 0 },
        ],
      },
    ],
  },
  {
    id: 'physics',
    title: 'Introduction to Physics',
    description: 'Discover the laws of motion, gravity, and the universe.',
    icon: 'rocket',
    color: 'bg-blue-500',
    modules: [
        {
            id: 'phy-1',
            title: 'What is Physics?',
            content: 'Physics is the natural science that studies matter, its fundamental constituents, its motion and behavior through space and time, and the related entities of energy and force. It is the most fundamental scientific discipline, with its main goal being to understand how the universe behaves.',
            quiz: [
                { id: 'q1', questionText: 'Physics is the study of...', options: ['Living organisms', 'Chemical reactions', 'Matter and energy', 'The Earth\'s surface'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'A key part of physics is using the scientific method, which begins with...', options: ['A conclusion', 'An experiment', 'An observation and question', 'A theory'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'phy-2',
            title: 'Motion in a Straight Line (Kinematics)',
            content: 'Kinematics is the branch of mechanics concerned with the motion of objects without reference to the forces which cause the motion. Key concepts include displacement (change in position), velocity (rate of change of displacement, or speed in a direction), and acceleration (rate of change of velocity).',
            quiz: [
                { id: 'q1', questionText: 'If a car travels 120 miles in 2 hours, what is its average speed?', options: ['60 mph', '120 mph', '240 mph', '30 mph'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'Acceleration is defined as the rate of change of what?', options: ['Position', 'Distance', 'Velocity', 'Mass'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'phy-3',
            title: 'Newton\'s First Law: Inertia',
            content: 'Newton\'s First Law of Motion states that an object will remain at rest or in uniform motion in a straight line unless acted upon by an external force. This property of an object to resist changes in its state of motion is called inertia. The more mass an object has, the more inertia it has.',
            quiz: [
                { id: 'q1', questionText: 'A book sitting on a table will not move unless a force acts on it. This is an example of:', options: ['Inertia', 'Gravity', 'Acceleration', 'Friction'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'Which object has the most inertia?', options: ['A feather', 'A pebble', 'A car', 'A basketball'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'phy-4',
            title: 'Newton\'s Second Law: F = ma',
            content: 'Newton\'s Second Law states that the acceleration of an object is directly proportional to the net force applied and inversely proportional to its mass. The formula is F = ma, where F is force, m is mass, and a is acceleration. This means a greater force will produce a greater acceleration, while a greater mass will produce less acceleration for the same force.',
            quiz: [
                { id: 'q1', questionText: 'If you push a 10 kg box with a force of 50 N, what is its acceleration?', options: ['500 m/s²', '5 m/s²', '0.2 m/s²', '40 m/s²'], correctAnswerIndex: 1 },
                { id: 'q2', questionText: 'To get a heavy ball and a light ball to accelerate at the same rate, you need to push the heavy ball with...', options: ['Less force', 'The same force', 'More force', 'No force'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'phy-5',
            title: 'Newton\'s Third Law: Action-Reaction',
            content: 'Newton\'s Third Law states that for every action, there is an equal and opposite reaction. This means that in every interaction, there is a pair of forces acting on the two interacting objects. The size of the forces is equal, but their directions are opposite. For example, when a rocket expels gas downwards (action), the gas pushes the rocket upwards (reaction).',
            quiz: [
                { id: 'q1', questionText: 'When you jump, your legs push down on the ground. What is the reaction force?', options: ['The ground pushes up on you', 'Gravity pulls you down', 'Air resistance pushes against you', 'There is no reaction force'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'According to Newton\'s Third Law, forces always occur in...', options: ['Singles', 'Pairs', 'Threes', 'Random amounts'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'phy-6',
            title: 'Introduction to Gravity',
            content: 'Gravity is the fundamental force of attraction that exists between any two objects with mass. The more massive the objects and the closer they are, the stronger the gravitational pull. On Earth, gravity gives weight to objects and causes them to fall toward the ground when dropped.',
            quiz: [
                { id: 'q1', questionText: 'What is the key difference between mass and weight?', options: ['They are the same thing', 'Mass is the amount of matter, weight is the force of gravity on that mass', 'Weight is the amount of matter, mass is the force of gravity', 'Mass is measured in pounds, weight in kilograms'], correctAnswerIndex: 1 },
                { id: 'q2', questionText: 'The force of gravity between two objects will be strongest when they are...', options: ['Far apart and low mass', 'Close together and low mass', 'Far apart and high mass', 'Close together and high mass'], correctAnswerIndex: 3 },
            ],
        },
        {
            id: 'phy-7',
            title: 'Work and Energy',
            content: 'In physics, work is done when a force causes an object to move a certain distance. Energy is the ability to do work. The two main forms are kinetic energy (the energy of motion) and potential energy (stored energy due to an object\'s position, like a ball held up high).',
            quiz: [
                { id: 'q1', questionText: 'A car moving down the highway has what type of energy?', options: ['Potential energy', 'Kinetic energy', 'Chemical energy', 'No energy'], correctAnswerIndex: 1 },
                { id: 'q2', questionText: 'If you push against a wall, but it doesn\'t move, how much work have you done on the wall?', options: ['A large amount', 'A small amount', 'It depends on the force', 'Zero'], correctAnswerIndex: 3 },
            ],
        },
        {
            id: 'phy-8',
            title: 'Conservation of Energy',
            content: 'The law of conservation of energy is a fundamental principle stating that energy cannot be created or destroyed, only changed from one form into another. For example, as a rollercoaster car goes down a hill, its potential energy is converted into kinetic energy. The total amount of energy in the system remains constant.',
            quiz: [
                { id: 'q1', questionText: 'A light bulb transforms electrical energy into what two main forms?', options: ['Light and heat energy', 'Kinetic and potential energy', 'Chemical and sound energy', 'Mechanical and nuclear energy'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'As a pendulum swings upwards, its kinetic energy is converted into...', options: ['More kinetic energy', 'Chemical energy', 'Potential energy', 'Electrical energy'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'phy-9',
            title: 'Introduction to Waves',
            content: 'A wave is a disturbance that transfers energy from one place to another. In a transverse wave (like light or ripples on water), the disturbance moves perpendicular to the direction of the wave. In a longitudinal wave (like sound), the disturbance moves parallel to the direction of the wave. Key properties include amplitude (height), wavelength (length), and frequency (rate).',
            quiz: [
                { id: 'q1', questionText: 'Sound is an example of what type of wave?', options: ['Transverse', 'Electromagnetic', 'Longitudinal', 'Surface'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'What does the amplitude of a wave measure?', options: ['Its speed', 'Its length', 'Its height or intensity', 'Its frequency'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'phy-10',
            title: 'Introduction to Electricity',
            content: 'Electricity is the flow of electric charge. It is based on the behavior of protons (positive charge) and electrons (negative charge). Static electricity is a buildup of charge on an object. A circuit is a closed loop that allows electric current (the flow of electrons) to travel. Materials that allow current to flow easily are called conductors (like copper), while those that don\'t are insulators (like rubber).',
            quiz: [
                { id: 'q1', questionText: 'Which of these materials is a good electrical conductor?', options: ['Rubber', 'Wood', 'Copper', 'Glass'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'The flow of electrons in a circuit is called...', options: ['Voltage', 'Resistance', 'Current', 'Charge'], correctAnswerIndex: 2 },
            ],
        },
    ],
  },
  {
    id: 'literature',
    title: 'World Literature',
    description: 'Dive into classic stories, poems, and plays from around the globe.',
    icon: 'book',
    color: 'bg-amber-500',
    modules: [
        {
            id: 'lit-1',
            title: 'The Epic of Gilgamesh',
            content: 'Originating from ancient Mesopotamia, this is one of the earliest surviving works of literature. It tells the story of Gilgamesh, a king who befriends a wild man named Enkidu. After Enkidu\'s death, a grief-stricken Gilgamesh embarks on a quest for immortality, ultimately learning that human life is finite and he must find meaning in his achievements and relationships.',
            quiz: [
                { id: 'q1', questionText: 'What is Gilgamesh searching for during the second half of the epic?', options: ['A great treasure', 'A new kingdom', 'Eternal life', 'Revenge'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'The Epic of Gilgamesh explores themes of friendship and...', options: ['War', 'Mortality', 'Magic', 'Politics'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'lit-2',
            title: 'Homer\'s Odyssey',
            content: 'This ancient Greek epic poem follows the hero Odysseus on his ten-year journey home after the Trojan War. He faces mythical creatures like the Cyclops and the Sirens, angers the gods, and must use his cunning to overcome every obstacle. The story is a defining tale of perseverance, heroism, and the longing for home.',
            quiz: [
                { id: 'q1', questionText: 'Who is the main hero of the Odyssey?', options: ['Achilles', 'Hercules', 'Zeus', 'Odysseus'], correctAnswerIndex: 3 },
                { id: 'q2', questionText: 'What major war did the hero fight in before his journey home?', options: ['The Persian War', 'The Trojan War', 'The Peloponnesian War', 'World War I'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'lit-3',
            title: 'The Tragedies of Sophocles',
            content: 'Sophocles was a master of Greek tragedy. In his most famous play, *Oedipus Rex*, King Oedipus tries to discover the cause of a plague in his city. He discovers a terrible prophecy that he has unknowingly fulfilled: he has killed his father and married his mother. A tragic hero is a noble character with a fatal flaw (hamartia) that leads to their downfall.',
            quiz: [
                { id: 'q1', questionText: 'A "tragic hero" is typically a character who is noble but has a...', options: ['Secret power', 'Magical weapon', 'Fatal flaw', 'Happy ending'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'What is the terrible truth Oedipus uncovers about himself?', options: ['He is not the true king', 'He has angered the gods', 'He killed his father and married his mother', 'His kingdom is bankrupt'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'lit-4',
            title: 'The Aeneid by Virgil',
            content: 'This epic poem from ancient Rome tells the story of Aeneas, a Trojan hero who escapes the fall of Troy and journeys to Italy to become the ancestor of the Romans. Unlike the Greek hero Odysseus who is driven by a desire to return home, the Roman hero Aeneas is driven by a sense of duty (pietas) to his people and his destiny to found a new city.',
            quiz: [
                { id: 'q1', questionText: 'Where is Aeneas trying to go to fulfill his destiny?', options: ['Greece', 'Egypt', 'Troy', 'Italy'], correctAnswerIndex: 3 },
                { id: 'q2', questionText: 'The central theme and driving force for the hero Aeneas is his sense of...', options: ['Adventure', 'Duty', 'Greed', 'Revenge'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'lit-5',
            title: 'One Thousand and One Nights',
            content: 'Also known as The Arabian Nights, this is a collection of Middle Eastern folk tales told by the clever Scheherazade. To save her own life, she tells her husband, the king, a new story each night, always leaving it on a cliffhanger so he will spare her to hear the end the next day. Famous stories from this collection include "Aladdin" and "Sinbad the Sailor."',
            quiz: [
                { id: 'q1', questionText: 'Who is the main storyteller in *One Thousand and One Nights*?', options: ['Aladdin', 'Sinbad', 'The King', 'Scheherazade'], correctAnswerIndex: 3 },
                { id: 'q2', questionText: 'Why does Scheherazade tell stories every night?', options: ['To entertain the court', 'To save her own life', 'To become famous', 'To earn money'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'lit-6',
            title: 'The Divine Comedy by Dante',
            content: 'This epic poem from medieval Italy describes the author Dante\'s journey through the three realms of the afterlife: Hell (Inferno), Purgatory, and Paradise. It is an allegory for the soul\'s journey towards God. The Inferno is the most famous part, depicting Hell as nine concentric circles of torment, with each punishment fitting the sin.',
            quiz: [
                { id: 'q1', questionText: 'Which part of the afterlife is most famously described in *The Divine Comedy*?', options: ['Inferno (Hell)', 'Purgatory', 'Paradise (Heaven)', 'The Underworld'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'Dante\'s journey is an allegory for what?', options: ['A political campaign', 'A scientific discovery', 'The soul\'s journey to God', 'A simple vacation'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'lit-7',
            title: 'Don Quixote by Cervantes',
            content: 'Considered one of the first modern novels, this Spanish work tells the story of a nobleman who reads so many chivalric romances that he loses his sanity and decides to become a knight-errant himself. He recruits a simple farmer, Sancho Panza, as his squire. The novel explores themes of idealism versus realism and the nature of reality itself.',
            quiz: [
                { id: 'q1', questionText: 'What inspires Don Quixote to become a knight?', options: ['A royal decree', 'Reading too many books about knights', 'A dream', 'A desire for wealth'], correctAnswerIndex: 1 },
                { id: 'q2', questionText: 'Who is Don Quixote\'s faithful squire?', options: ['Rocinante', 'Dulcinea', 'Sancho Panza', 'Cervantes'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'lit-8',
            title: 'The Poetry of Rumi',
            content: 'Rumi was a 13th-century Persian poet and Sufi mystic whose work is celebrated for its spiritual depth and beauty. His poems often use the language of romantic love as a metaphor for a deeper spiritual connection and longing for the divine. His themes are universal, focusing on love, wisdom, and the journey of the soul.',
            quiz: [
                { id: 'q1', questionText: 'Rumi was a poet from which ancient empire?', options: ['Roman', 'Greek', 'Persian', 'Egyptian'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'What is a central theme in Rumi\'s poetry?', options: ['War and conflict', 'Political power', 'Spiritual love and connection to the divine', 'Scientific observation'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'lit-9',
            title: 'Things Fall Apart by Chinua Achebe',
            content: 'This 20th-century African novel provides a powerful depiction of the clash between traditional Igbo culture in Nigeria and the arrival of European colonialists and missionaries. The story follows Okonkwo, a fierce clan leader, as his world is turned upside down by the changes. The title itself signifies the destruction of his culture.',
            quiz: [
                { id: 'q1', questionText: 'The novel *Things Fall Apart* is set in which continent?', options: ['South America', 'Asia', 'Europe', 'Africa'], correctAnswerIndex: 3 },
                { id: 'q2', questionText: 'What is the main conflict in the novel?', options: ['A war between two villages', 'A family dispute over land', 'The clash between local culture and European colonialism', 'A struggle against a natural disaster'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'lit-10',
            title: 'One Hundred Years of Solitude by Márquez',
            content: 'This landmark 20th-century novel from Latin America tells the multi-generational story of the Buendía family in the fictional town of Macondo. It is the most famous example of a literary style called magical realism, where fantastical and mythical elements are included in an otherwise realistic narrative. For example, a character might ascend to heaven while folding laundry.',
            quiz: [
                { id: 'q1', questionText: 'The literary style that blends the fantastical with the realistic is called:', options: ['Science Fiction', 'Fantasy', 'Magical Realism', 'Historical Fiction'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'The novel tells the story of which family?', options: ['The Corleones', 'The Skywalkers', 'The Buendías', 'The Starks'], correctAnswerIndex: 2 },
            ],
        },
    ],
  },
  {
    id: 'cs',
    title: 'Computer Science 101',
    description: 'Grasp the basics of programming, algorithms, and data structures.',
    icon: 'computer',
    color: 'bg-indigo-500',
    modules: [
        {
            id: 'cs-1',
            title: 'What is Programming?',
            content: 'Programming is the process of creating a set of instructions that tell a computer how to perform a task. We write these instructions using a programming language, like Python or JavaScript. An algorithm is the plan, the step-by-step logic for solving a problem, which is then translated into code.',
            quiz: [
                { id: 'q1', questionText: 'A step-by-step plan for solving a problem is called an...', options: ['Algorithm', 'Programming Language', 'Variable', 'Compiler'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'Which of the following is an example of a programming language?', options: ['HTML', 'Python', 'English', 'CSS'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'cs-2',
            title: 'Your First Program: "Hello, World!"',
            content: 'A "Hello, World!" program is a simple tradition in computer programming. It is often the very first program a beginner writes. Its only purpose is to display the message "Hello, World!" on the screen. This confirms that the programming language and environment are set up correctly. In Python, this is as simple as writing: print("Hello, World!")',
            quiz: [
                { id: 'q1', questionText: 'What is the main purpose of a "Hello, World!" program?', options: ['To perform a complex calculation', 'To test that the coding environment is working', 'To create a webpage', 'To store data'], correctAnswerIndex: 1 },
                { id: 'q2', questionText: 'In Python, what command is used to display text on the screen?', options: ['display()', 'show()', 'print()', 'text()'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'cs-3',
            title: 'Variables and Data Types',
            content: 'A variable is like a container that stores a piece of information. This information can be of different types, or data types. A string is text (like "hello"), an integer is a whole number (like 10), and a boolean is a value that can only be true or false.',
            quiz: [
                { id: 'q1', questionText: 'If you want to store a person\'s age as a whole number, which data type would you use?', options: ['String', 'Boolean', 'Integer', 'Float'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'The value `True` is an example of which data type?', options: ['String', 'Integer', 'Boolean', 'Variable'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'cs-4',
            title: 'Basic Operators',
            content: 'Operators are symbols that perform operations on variables and values. Arithmetic operators include +, -, *, and / for math. Comparison operators, like == (equal to), != (not equal to), < (less than), and > (greater than), are used to compare values and result in a boolean (true or false) value.',
            quiz: [
                { id: 'q1', questionText: 'What will be the result of the expression 5 > 3?', options: ['True', 'False', '5', '3'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'Which operator is used to check if two values are equal?', options: ['=', '===', '!=', '=='], correctAnswerIndex: 3 },
            ],
        },
        {
            id: 'cs-5',
            title: 'Control Flow: If-Else Statements',
            content: 'If-else statements allow a program to make decisions. The program evaluates a condition: if the condition is true, it executes a specific block of code. If the condition is false, it executes a different block of code (the "else" block). This allows programs to behave differently based on different inputs.',
            quiz: [
                { id: 'q1', questionText: 'An if-else statement is used to help a program...', options: ['Repeat code', 'Store information', 'Make decisions', 'Display text'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'If the condition in an "if" statement is false, which block of code will run?', options: ['The "if" block', 'The "else" block', 'Both blocks', 'Neither block'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'cs-6',
            title: 'Introduction to Loops',
            content: 'Loops are used to repeat a block of code multiple times. A \'for\' loop is often used to iterate over a sequence (like a list) a specific number of times. A \'while\' loop is used to repeat code as long as a certain condition remains true. They are essential for automating repetitive tasks.',
            quiz: [
                { id: 'q1', questionText: 'Which type of loop is best for repeating a task 10 times?', options: ['If-else loop', 'While loop', 'For loop', 'Function loop'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'A `while` loop continues to execute as long as its condition is...', options: ['False', 'True', 'A number', 'A string'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'cs-7',
            title: 'Data Structures: Lists/Arrays',
            content: 'A list (or array in some languages) is a data structure that stores a collection of items in an ordered sequence. You can access items in a list by their index, which usually starts at 0. Lists are incredibly versatile for storing and organizing groups of related data.',
            quiz: [
                { id: 'q1', questionText: 'If you have a list called `my_list = ["apple", "banana", "cherry"]`, what is at index 0?', options: ['apple', 'banana', 'cherry', 'nothing'], correctAnswerIndex: 0 },
                { id: 'q2', questionText: 'What is the primary purpose of a list or array?', options: ['To make a single decision', 'To store a single value', 'To store an ordered collection of items', 'To repeat code'], correctAnswerIndex: 2 },
            ],
        },
        {
            id: 'cs-8',
            title: 'Introduction to Functions',
            content: 'A function is a named, reusable block of code that performs a specific action. You can "call" a function to execute its code. Functions help organize code into logical, manageable pieces, prevent repetition, and make programs easier to read and debug. They can take inputs (called parameters) and return an output value.',
            quiz: [
                { id: 'q1', questionText: 'What is the main benefit of using functions?', options: ['Making the code run faster', 'Making the code reusable and organized', 'Storing many variables', 'They are the only way to do math'], correctAnswerIndex: 1 },
                { id: 'q2', questionText: 'Inputs that a function can accept are called...', options: ['Variables', 'Outputs', 'Returns', 'Parameters'], correctAnswerIndex: 3 },
            ],
        },
        {
            id: 'cs-9',
            title: 'Problem Solving with Algorithms',
            content: 'Before writing any code, it\'s crucial to have a clear plan. Developing an algorithm involves breaking down a complex problem into smaller, manageable steps. You can write this plan in pseudocode (an informal description of the steps) to work out the logic before worrying about the specific syntax of a programming language.',
            quiz: [
                { id: 'q1', questionText: 'What is the first step in solving a problem with programming?', options: ['Writing code immediately', 'Debugging the code', 'Understanding and planning the steps (algorithm)', 'Choosing a programming language'], correctAnswerIndex: 2 },
                { id: 'q2', questionText: 'An informal, high-level description of the operating principle of a computer program is called...', options: ['Source code', 'Pseudocode', 'A compiler', 'A variable'], correctAnswerIndex: 1 },
            ],
        },
        {
            id: 'cs-10',
            title: 'What\'s Next? Introduction to Fields',
            content: 'Computer science is a vast field with many specializations. Web development involves building websites and web applications. Game development focuses on creating video games. Data science involves analyzing large sets of data to find insights. Artificial intelligence (AI) and machine learning aim to create intelligent systems that can learn.',
            quiz: [
                { id: 'q1', questionText: 'Which field of computer science would you enter to build an interactive website?', options: ['Game Development', 'Data Science', 'Artificial Intelligence', 'Web Development'], correctAnswerIndex: 3 },
                { id: 'q2', questionText: 'The field that focuses on creating systems that can learn from data is called...', options: ['Web Development', 'Machine Learning', 'Graphic Design', 'Network Administration'], correctAnswerIndex: 1 },
            ],
        },
    ],
  },
  {
    id: 'history',
    title: 'U.S. History Foundations',
    description: 'Journey through the pivotal moments that shaped a nation.',
    icon: 'book',
    color: 'bg-cyan-500',
    modules: [
      {
        id: 'hist-1',
        title: 'The First Americans & Exploration',
        content: 'Before 1492, the Americas were home to diverse and complex Native American societies. The arrival of European explorers like Christopher Columbus initiated a period of vast cultural and ecological exchange, but also conflict and conquest.',
        quiz: [
          { id: 'q1', questionText: 'Who are the "First Americans"?', options: ['European settlers', 'Vikings', 'Native American societies', 'The colonists'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Which explorer\'s voyage in 1492 opened up the New World to European colonization?', options: ['Vasco da Gama', 'Ferdinand Magellan', 'Christopher Columbus', 'Leif Erikson'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'hist-2',
        title: 'The Thirteen Colonies',
        content: 'The British established thirteen colonies on the Atlantic coast. These were grouped into three regions: New England (focused on shipping and religion), the Middle Colonies (known for diversity and farming), and the Southern Colonies (reliant on large plantations and agriculture).',
        quiz: [
          { id: 'q1', questionText: 'Which colonial region\'s economy was most dependent on large-scale agriculture and plantations?', options: ['New England', 'Middle Colonies', 'Southern Colonies', 'Western Territories'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'How many original British colonies were there?', options: ['10', '50', '13', '8'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'hist-3',
        title: 'The American Revolution',
        content: 'Growing tensions over British taxes and a lack of colonial representation in Parliament led to the American Revolution. The colonists\' cry of "no taxation without representation" summarized their grievances. Key events like the Boston Tea Party fueled the desire for independence, culminating in the Declaration of Independence in 1776.',
        quiz: [
          { id: 'q1', questionText: 'What was the main slogan of the American Revolution?', options: ['"Give me liberty, or give me death!"', '"No taxation without representation"', '"The British are coming!"', '"Remember the Alamo"'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'In what year was the Declaration of Independence signed?', options: ['1776', '1492', '1812', '1789'], correctAnswerIndex: 0 },
        ],
      },
      {
        id: 'hist-4',
        title: 'The Constitution',
        content: 'After the revolution, the new nation created the U.S. Constitution, a document that established a federal government. It created three branches—the Legislative (Congress, makes laws), the Executive (President, enforces laws), and the Judicial (Supreme Court, interprets laws)—with a system of checks and balances.',
        quiz: [
          { id: 'q1', questionText: 'Which branch of government is responsible for making laws?', options: ['Executive', 'Judicial', 'Legislative', 'Presidential'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'What is the highest court in the United States?', options: ['The State Court', 'The District Court', 'The Supreme Court', 'The Federal Court'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'hist-5',
        title: 'Westward Expansion',
        content: 'In the 19th century, the United States expanded westward, driven by the idea of "Manifest Destiny"—the belief that the nation was destined to stretch from coast to coast. Major events included the Louisiana Purchase, which doubled the size of the country, and the Lewis and Clark expedition to explore the new territory.',
        quiz: [
          { id: 'q1', questionText: 'The belief that the U.S. was destined to expand across the continent was called:', options: ['The American Dream', 'The Monroe Doctrine', 'Manifest Destiny', 'The Great Awakening'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Which land deal in 1803 doubled the size of the United States?', options: ['The Florida Purchase', 'The Gadsden Purchase', 'The Alaska Purchase', 'The Louisiana Purchase'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'hist-6',
        title: 'The Civil War',
        content: 'Deep divisions between the northern (Union) and southern (Confederacy) states over issues of slavery and states\' rights led to the Civil War (1861-1865). The war was the deadliest in American history and ultimately resulted in the abolition of slavery and the preservation of the nation.',
        quiz: [
          { id: 'q1', questionText: 'What was the primary cause of the Civil War?', options: ['Taxes on tea', 'The issue of slavery', 'A dispute with Britain', 'The California Gold Rush'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'The northern states during the Civil War were known as the:', options: ['Confederacy', 'Loyalists', 'Union', 'Alliance'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'hist-7',
        title: 'Industrial Revolution & Immigration',
        content: 'The late 19th and early 20th centuries saw a massive shift in the U.S. with the rise of factories and new technology like the telephone and electric light bulb. This period, known as the Industrial Revolution, was also marked by large waves of immigration, with millions arriving from Europe through Ellis Island.',
        quiz: [
          { id: 'q1', questionText: 'What was a major feature of the Industrial Revolution?', options: ['A focus on farming', 'The rise of factories and machines', 'Expansion into the west', 'The abolition of slavery'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What was the famous entry point for many immigrants to the U.S. in New York?', options: ['Liberty Island', 'Alcatraz Island', 'Ellis Island', 'Staten Island'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'hist-8',
        title: 'The World Wars',
        content: 'In the 20th century, the United States became a global power through its involvement in two major conflicts. It entered World War I in 1917 and played a decisive role in World War II (1941-1945) after the attack on Pearl Harbor, fighting with the Allies against the Axis powers.',
        quiz: [
          { id: 'q1', questionText: 'Which event directly caused the U.S. to enter World War II?', options: ['The sinking of the Lusitania', 'The invasion of Poland', 'The attack on Pearl Harbor', 'The fall of France'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'In World War II, the United States was part of which alliance?', options: ['The Axis Powers', 'The Central Powers', 'The Allied Powers', 'The Triple Entente'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'hist-9',
        title: 'The Civil Rights Movement',
        content: 'The mid-20th century was marked by the Civil Rights Movement, a struggle by African Americans to achieve equal rights and end racial segregation and discrimination. Led by figures like Martin Luther King Jr., the movement used nonviolent protests, such as the Montgomery Bus Boycott, to achieve landmark legislation.',
        quiz: [
          { id: 'q1', questionText: 'Who was a key leader of the Civil Rights Movement known for his "I Have a Dream" speech?', options: ['Malcolm X', 'Rosa Parks', 'Martin Luther King Jr.', 'Thurgood Marshall'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'What was the main goal of the Civil Rights Movement?', options: ['To end the Cold War', 'To promote industrialization', 'To achieve racial equality', 'To expand U.S. territory'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'hist-10',
        title: 'The Cold War',
        content: 'After World War II, the U.S. and the Soviet Union entered a nearly 50-year period of tension known as the Cold War. It was an ideological struggle between democracy and communism that never erupted into direct military conflict between the two superpowers but was fought through proxy wars, an arms race, and the Space Race to land a man on the moon.',
        quiz: [
          { id: 'q1', questionText: 'The Cold War was a conflict between the United States and which other superpower?', options: ['The United Kingdom', 'China', 'The Soviet Union', 'Germany'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'The competition to achieve spaceflight superiority was known as the:', options: ['The Arms Race', 'The Space Race', 'The Great Race', 'The Tech Race'], correctAnswerIndex: 1 },
        ],
      },
    ],
  },
  {
    id: 'chemistry',
    title: 'Introduction to Chemistry',
    description: 'Uncover the building blocks of matter and the reactions that change our world.',
    icon: 'atom',
    color: 'bg-rose-500',
    modules: [
      {
        id: 'chem-1',
        title: 'What is Chemistry?',
        content: 'Chemistry is the scientific study of matter, its properties, how and why substances combine or separate to form other substances, and how substances interact with energy. Everything you can touch, taste, or smell is made of matter.',
        quiz: [
          { id: 'q1', questionText: 'Which of the following is an example of a chemical change?', options: ['Melting ice', 'Tearing paper', 'Baking a cake', 'Boiling water'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Chemistry is the study of what?', options: ['Life and living organisms', 'Matter and its properties', 'The Earth and its rocks', 'Space and planets'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'chem-2',
        title: 'The Atom',
        content: 'The atom is the basic building block of all matter. It consists of a central nucleus containing positively charged protons and neutral neutrons. Negatively charged electrons orbit the nucleus. The atomic number of an element is determined by the number of protons.',
        quiz: [
          { id: 'q1', questionText: 'Which particle has a positive charge?', options: ['Neutron', 'Electron', 'Proton', 'Molecule'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Where are protons and neutrons located in an atom?', options: ['Orbiting the outside', 'In the electron shell', 'In the nucleus', 'They are not in the atom'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'chem-3',
        title: 'The Periodic Table',
        content: 'The Periodic Table of Elements is a chart that organizes all known elements based on their atomic number and chemical properties. Elements in the same column (group) share similar properties. Each element is represented by a unique symbol (e.g., H for Hydrogen).',
        quiz: [
          { id: 'q1', questionText: 'What is the chemical symbol for the element Oxygen?', options: ['O', 'Ox', 'Oxy', 'Og'], correctAnswerIndex: 0 },
          { id: 'q2', questionText: 'Elements in the same vertical column of the periodic table are called a:', options: ['Period', 'Group', 'Row', 'Block'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'chem-4',
        title: 'Chemical Bonds',
        content: 'Atoms connect with other atoms to form molecules through chemical bonds. In an ionic bond, one atom transfers electrons to another. In a covalent bond, atoms share electrons. These bonds are the "glue" that holds matter together.',
        quiz: [
          { id: 'q1', questionText: 'When atoms SHARE electrons, what kind of bond is formed?', options: ['Ionic bond', 'Metallic bond', 'Hydrogen bond', 'Covalent bond'], correctAnswerIndex: 3 },
          { id: 'q2', questionText: 'Table salt (NaCl) is formed when Sodium transfers an electron to Chlorine. This is an example of an:', options: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Atomic bond'], correctAnswerIndex: 0 },
        ],
      },
      {
        id: 'chem-5',
        title: 'States of Matter',
        content: 'Matter typically exists in one of three states: solid, liquid, or gas. In a solid, particles are tightly packed and vibrate in place. In a liquid, particles are close but can slide past one another. In a gas, particles are far apart and move randomly.',
        quiz: [
          { id: 'q1', questionText: 'In which state of matter are particles farthest apart and move most freely?', options: ['Solid', 'Liquid', 'Gas', 'Plasma'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'The process of a liquid turning into a solid is called:', options: ['Melting', 'Boiling', 'Freezing', 'Evaporation'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'chem-6',
        title: 'Chemical Reactions',
        content: 'A chemical reaction is a process that leads to the chemical transformation of one set of chemical substances to another. The starting materials are called reactants, and the final substances are called products. A key principle is the conservation of mass: matter is not created or destroyed.',
        quiz: [
          { id: 'q1', questionText: 'In the reaction 2H₂ + O₂ → 2H₂O, what is the product?', options: ['Hydrogen (H₂)', 'Oxygen (O₂)', 'Water (H₂O)', 'Both H₂ and O₂'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'The starting substances in a chemical reaction are called:', options: ['Products', 'Reactants', 'Solutions', 'Elements'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'chem-7',
        title: 'Acids and Bases',
        content: 'Acids and bases are two classes of chemical compounds with opposite properties. Acids taste sour (like lemon juice), while bases feel slippery (like soap). The pH scale, from 0 to 14, measures how acidic or basic a substance is. A pH of 7 is neutral, below 7 is acidic, and above 7 is basic.',
        quiz: [
          { id: 'q1', questionText: 'A substance with a pH of 2 would be considered:', options: ['Strongly acidic', 'Weakly acidic', 'Neutral', 'Strongly basic'], correctAnswerIndex: 0 },
          { id: 'q2', questionText: 'Which of the following is a common property of a base?', options: ['Tastes sour', 'Feels slippery', 'Reacts with metals', 'Has a low pH'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'chem-8',
        title: 'Solutions and Mixtures',
        content: 'A mixture is a combination of two or more substances that are not chemically bonded. A solution is a special type of uniform mixture where one substance (the solute) dissolves into another (the solvent). For example, in salt water, salt is the solute and water is the solvent.',
        quiz: [
          { id: 'q1', questionText: 'In a cup of sugar water, what is the solvent?', options: ['Sugar', 'Water', 'The cup', 'The spoon'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Which of the following is an example of a mixture, not a solution?', options: ['Air', 'Salt water', 'A salad', 'Brass'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'chem-9',
        title: 'Introduction to Organic Chemistry',
        content: 'Organic chemistry is the study of carbon compounds. Carbon is a unique element because it can form four strong bonds with other atoms, allowing it to create long, complex chains and rings. This ability is the foundation for the molecules of life, like DNA and proteins.',
        quiz: [
          { id: 'q1', questionText: 'Organic chemistry is the study of compounds containing which element?', options: ['Oxygen', 'Hydrogen', 'Carbon', 'Nitrogen'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Why is carbon able to form so many different compounds?', options: ['It is a metal', 'It is very rare', 'It can form four stable bonds', 'It is a gas at room temperature'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'chem-10',
        title: 'Chemistry in Everyday Life',
        content: 'Chemistry is all around us. It explains why baking soda makes cakes rise (an acid-base reaction), how soap cleans away grease, and how medicines work in our bodies. Understanding basic chemistry helps us understand the world on a molecular level.',
        quiz: [
          { id: 'q1', questionText: 'The process of cooking an egg involves a chemical change called:', options: ['Melting', 'Freezing', 'Denaturing proteins', 'Dissolving'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Which of these everyday activities involves a chemical reaction?', options: ['Charging a phone', 'Lighting a match', 'Digesting food', 'All of the above'], correctAnswerIndex: 3 },
        ],
      },
    ],
  },
  {
    id: 'economics',
    title: 'Basics of Economics',
    description: 'Learn about scarcity, supply and demand, and how economies work.',
    icon: 'chart',
    color: 'bg-teal-500',
    modules: [
      {
        id: 'econ-1',
        title: 'Scarcity and Choice',
        content: 'The fundamental concept in economics is scarcity: we have unlimited wants, but the resources (like time and money) to fulfill those wants are limited. Because of scarcity, we must make choices about how to use our resources.',
        quiz: [
          { id: 'q1', questionText: 'Which of the following is an example of a scarcity in your own life?', options: ['Too much homework', 'Limited time in a day', 'Too many video games', 'Unlimited internet'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Economics is the study of how people make:', options: ['Friends', 'Laws', 'Choices', 'Art'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'econ-2',
        title: 'Supply and Demand',
        content: 'Supply is the amount of a good or service available, and demand is how much people want it. These two forces work together to determine the price of things. If demand is high and supply is low, the price goes up. If supply is high and demand is low, the price goes down.',
        quiz: [
          { id: 'q1', questionText: 'If a popular new sneaker is released in very limited quantities, what will likely happen to its price?', options: ['It will go down', 'It will stay the same', 'It will go up', 'It will become free'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'What term describes the amount of a product that is available for sale?', options: ['Demand', 'Price', 'Scarcity', 'Supply'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'econ-3',
        title: 'Opportunity Cost',
        content: 'Opportunity cost is the value of the next-best alternative you give up when you make a choice. If you choose to spend two hours studying, the opportunity cost might be the movie you didn\'t get to watch. Every choice has an opportunity cost.',
        quiz: [
          { id: 'q1', questionText: 'If you use your last $10 to buy a pizza instead of a book, what is the opportunity cost?', options: ['The $10', 'The pizza', 'The book', 'Nothing'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Opportunity cost is the value of the...', options: ['Choice you made', 'Best thing you could have done', 'Next-best alternative', 'Money you spent'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'econ-4',
        title: 'Factors of Production',
        content: 'To produce any good or service, you need four factors of production. Land includes all natural resources. Labor is the human effort. Capital includes the tools, machinery, and buildings. Entrepreneurship is the idea and risk-taking that brings the other three together.',
        quiz: [
          { id: 'q1', questionText: 'A factory building is an example of which factor of production?', options: ['Land', 'Labor', 'Capital', 'Entrepreneurship'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Which of the following is NOT one of the four factors of production?', options: ['Labor', 'Money', 'Land', 'Capital'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'econ-5',
        title: 'Economic Systems',
        content: 'Societies organize their economies in different ways. In a Command economy, the government makes all the decisions. In a Market economy (like the U.S.), decisions are made by individuals and businesses based on supply and demand. A Traditional economy is based on customs and beliefs.',
        quiz: [
          { id: 'q1', questionText: 'In which economic system does the government control all economic decisions?', options: ['Market economy', 'Traditional economy', 'Command economy', 'Mixed economy'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'The United States has an economy that is closest to which type?', options: ['Market', 'Command', 'Traditional', 'Barter'], correctAnswerIndex: 0 },
        ],
      },
      {
        id: 'econ-6',
        title: 'Micro vs. Macroeconomics',
        content: 'Economics is studied on two levels. Microeconomics focuses on the small picture: the economic decisions of individuals, households, and businesses. Macroeconomics looks at the big picture: the economy as a whole, including topics like inflation, unemployment, and national growth.',
        quiz: [
          { id: 'q1', questionText: 'Studying the unemployment rate of a whole country is an example of:', options: ['Microeconomics', 'Macroeconomics', 'Business studies', 'Personal finance'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Deciding how a company should price its new phone is a question of:', options: ['Microeconomics', 'Macroeconomics', 'International trade', 'Government policy'], correctAnswerIndex: 0 },
        ],
      },
      {
        id: 'econ-7',
        title: 'Personal Finance: Budgeting',
        content: 'Budgeting is a key economic skill for personal life. It involves tracking your income (money you earn) and your expenses (money you spend) to make sure you are not spending more than you make. A budget helps you plan for and achieve your financial goals.',
        quiz: [
          { id: 'q1', questionText: 'What is the first step in creating a budget?', options: ['Saving money', 'Tracking income and expenses', 'Making investments', 'Asking for a raise'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'The money you earn from a job is called your:', options: ['Expense', 'Budget', 'Income', 'Debt'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'econ-8',
        title: 'The Role of Money',
        content: 'Money serves three main functions: it is a medium of exchange (we use it to buy things), a unit of account (it provides a common measure of value), and a store of value (we can save it for later). It makes trade much more efficient than bartering (trading goods directly).',
        quiz: [
          { id: 'q1', questionText: 'Trading a sandwich for a comic book is an example of:', options: ['Using money', 'Bartering', 'Saving', 'Investing'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Which is NOT a primary function of money?', options: ['Medium of exchange', 'Store of value', 'Source of happiness', 'Unit of account'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'econ-9',
        title: 'Trade and Specialization',
        content: 'Specialization is when a person, business, or country focuses on producing a good or service they are good at making. They can then trade with others for the things they don\'t produce. This leads to greater efficiency and more goods and services for everyone.',
        quiz: [
          { id: 'q1', questionText: 'When a doctor focuses only on practicing medicine, this is an example of:', options: ['Scarcity', 'Opportunity cost', 'Specialization', 'A market'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'Specialization and trade lead to...', options: ['Fewer goods', 'Higher prices', 'Greater efficiency', 'Economic collapse'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'econ-10',
        title: 'What is a Market?',
        content: 'A market isn\'t just a physical place. In economics, a market is any situation where buyers and sellers come together to exchange goods and services. This can be a local farmers\' market, the New York Stock Exchange, or an online store like Amazon.',
        quiz: [
          { id: 'q1', questionText: 'Which of the following is an example of a market?', options: ['A grocery store', 'An online auction site', 'A garage sale', 'All of the above'], correctAnswerIndex: 3 },
          { id: 'q2', questionText: 'What two groups are essential for a market to exist?', options: ['Buyers and sellers', 'Government and police', 'Producers and advertisers', 'Banks and borrowers'], correctAnswerIndex: 0 },
        ],
      },
    ],
  },
  {
    id: 'writing',
    title: 'Creative Writing Essentials',
    description: 'Unleash your imagination and learn the art of storytelling.',
    icon: 'pencil',
    color: 'bg-orange-500',
    modules: [
      {
        id: 'write-1',
        title: 'Finding Your Story Idea',
        content: 'Great stories can come from anywhere! You can find inspiration by observing the world, asking "what if...?" questions, or using a writing prompt. The key is to find a core idea that interests you and has the potential for conflict.',
        quiz: [
          { id: 'q1', questionText: 'What is a good way to brainstorm a story idea?', options: ['Stare at a blank page', 'Ask "what if...?"', 'Wait for inspiration to strike', 'Only write what you know'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'A story needs a central problem or struggle, which is also called:', options: ['The setting', 'The character', 'The conflict', 'The theme'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'write-2',
        title: 'Creating Compelling Characters',
        content: 'A story is only as good as its characters. The main character, or protagonist, should have a clear goal or motivation. They should also have flaws and weaknesses to make them relatable and interesting.',
        quiz: [
          { id: 'q1', questionText: 'The main character of a story is called the:', options: ['Antagonist', 'Narrator', 'Protagonist', 'Setting'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'To make a character feel real, it\'s important to give them:', options: ['Superpowers', 'A perfect life', 'A goal and a flaw', 'No problems'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'write-3',
        title: 'Setting the Scene',
        content: 'Setting is where and when your story takes place. To bring your setting to life, use the five senses: sight, sound, smell, touch, and taste. This helps the reader imagine they are really there.',
        quiz: [
          { id: 'q1', questionText: 'Describing the "smell of rain on hot pavement" appeals to which sense?', options: ['Sight', 'Touch', 'Smell', 'Taste'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'What are the two main components of setting?', options: ['Character and plot', 'Time and place', 'Good and evil', 'Beginning and end'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'write-4',
        title: 'Plotting Your Story',
        content: 'Plot is the sequence of events in a story. Most stories follow a narrative arc: Exposition (introduction), Rising Action (building suspense), Climax (the turning point), Falling Action (winding down), and Resolution (the end).',
        quiz: [
          { id: 'q1', questionText: 'The most exciting moment or turning point of a story is called the:', options: ['Exposition', 'Climax', 'Resolution', 'Rising Action'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What part of the story introduces the characters and setting?', options: ['Climax', 'Resolution', 'Exposition', 'Falling Action'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'write-5',
        title: '"Show, Don\'t Tell"',
        content: 'This is a fundamental rule of writing. Instead of telling the reader a character is angry (e.g., "He was angry"), show it through their actions, words, and body language (e.g., "He slammed the door and clenched his fists").',
        quiz: [
          { id: 'q1', questionText: 'Which of the following is an example of "showing"?', options: ['"She was sad."', '"Tears streamed down her face."', '"He felt happy."', '"The room was scary."'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: '"Show, Don\'t Tell" makes a story more...', options: ['Boring and long', 'Engaging and immersive', 'Confusing', 'Simple'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'write-6',
        title: 'Writing Effective Dialogue',
        content: 'Dialogue is the conversation between characters. Good dialogue should sound natural, reveal character personality, and move the plot forward. Each character should have a unique voice.',
        quiz: [
          { id: 'q1', questionText: 'What is the purpose of dialogue in a story?', options: ['To fill up the page', 'To reveal character and advance the plot', 'To confuse the reader', 'To describe the setting'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Good dialogue should sound...', options: ['Robotic and formal', 'Natural and believable', 'Exactly like a textbook', 'Long and complicated'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'write-7',
        title: 'Point of View',
        content: 'Point of view is the perspective from which the story is told. First Person uses "I" (the narrator is a character). Second Person uses "You" (rare). Third Person uses "He/She/They" (the narrator is outside the story).',
        quiz: [
          { id: 'q1', questionText: 'If a story begins, "I walked down the street," what is the point of view?', options: ['First Person', 'Second Person', 'Third Person Limited', 'Third Person Omniscient'], correctAnswerIndex: 0 },
          { id: 'q2', questionText: 'Which point of view is most common in novels?', options: ['First Person', 'Second Person', 'Third Person', 'It varies wildly'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'write-8',
        title: 'Figurative Language',
        content: 'Figurative language makes writing more vivid. A simile is a comparison using "like" or "as" (e.g., "as brave as a lion"). A metaphor is a direct comparison (e.g., "He is a lion"). Personification gives human qualities to non-human things (e.g., "The wind whispered").',
        quiz: [
          { id: 'q1', questionText: '"The moon was a ghostly galleon" is an example of a:', options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Which figure of speech uses "like" or "as" to make a comparison?', options: ['Metaphor', 'Personification', 'Simile', 'Alliteration'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'write-9',
        title: 'The Art of Revision',
        content: 'Writing is rewriting. After finishing a first draft, it\'s essential to revise. This means rereading your work to improve the story, fix plot holes, strengthen descriptions, and correct spelling and grammar mistakes. No writer gets it perfect on the first try.',
        quiz: [
          { id: 'q1', questionText: 'What is the main goal of revision?', options: ['To make the story longer', 'To get it done as fast as possible', 'To improve and polish your writing', 'To change the main character'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'The first version of your story is called the:', options: ['Final copy', 'First draft', 'Published work', 'Masterpiece'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'write-10',
        title: 'Writing Your First Short Story',
        content: 'Now it\'s time to combine everything you\'ve learned! A short story should have a main character with a clear goal, a conflict that stands in their way, and a plot that moves from a clear beginning, through a middle, to a satisfying end. The most important thing is to have fun and write!',
        quiz: [
          { id: 'q1', questionText: 'A complete short story must have a...', options: ['Happy ending', 'Beginning, middle, and end', 'Surprise twist', 'Famous character'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What is the most important part of writing?', options: ['Following all the rules perfectly', 'Using big words', 'Getting started and finishing a draft', 'Making it very long'], correctAnswerIndex: 2 },
        ],
      },
    ],
  },
  {
    id: 'music',
    title: 'Fundamentals of Music Theory',
    description: 'Discover the language of music, from reading notes to building chords.',
    icon: 'music',
    color: 'bg-purple-500',
    modules: [
      {
        id: 'music-1',
        title: 'Pitch, Rhythm, and Melody',
        content: 'Music is made of several core elements. Pitch is the highness or lowness of a sound. Rhythm is the pattern of sounds and silences in time. Melody is a sequence of pitches that is musically satisfying; it\'s the part you hum.',
        quiz: [
          { id: 'q1', questionText: 'The highness or lowness of a musical note is its:', options: ['Rhythm', 'Pitch', 'Tempo', 'Volume'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'The "beat" of the music is related to its:', options: ['Pitch', 'Melody', 'Harmony', 'Rhythm'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'music-2',
        title: 'The Staff and Clefs',
        content: 'Music is written on a staff, which has five lines and four spaces. A clef at the beginning of the staff tells you which notes correspond to those lines and spaces. The most common are the Treble Clef (for higher notes) and the Bass Clef (for lower notes).',
        quiz: [
          { id: 'q1', questionText: 'How many lines are on a standard musical staff?', options: ['4', '5', '6', '7'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Which clef is used for instruments that play high notes, like a flute or violin?', options: ['Bass Clef', 'Alto Clef', 'Tenor Clef', 'Treble Clef'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'music-3',
        title: 'Note Durations',
        content: 'Notes have different shapes to show how long they should be held. A whole note is long (usually 4 beats). A half note is half of that (2 beats). A quarter note is one beat. An eighth note is half a beat.',
        quiz: [
          { id: 'q1', questionText: 'In common time, how many beats does a quarter note get?', options: ['One beat', 'Two beats', 'Four beats', 'Half a beat'], correctAnswerIndex: 0 },
          { id: 'q2', questionText: 'Which note is held for the longest duration?', options: ['Quarter note', 'Half note', 'Eighth note', 'Whole note'], correctAnswerIndex: 3 },
        ],
      },
      {
        id: 'music-4',
        title: 'Time Signatures',
        content: 'The time signature appears at the beginning of a piece of music as two numbers. The top number tells you how many beats are in each measure (or bar). The bottom number tells you what kind of note gets one beat. 4/4 time (common time) means four quarter-note beats per measure.',
        quiz: [
          { id: 'q1', questionText: 'In 4/4 time, how many beats are in one measure?', options: ['2', '3', '4', '8'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'In 3/4 time (a waltz), what kind of note gets one beat?', options: ['Whole note', 'Half note', 'Quarter note', 'Eighth note'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'music-5',
        title: 'The Major Scale',
        content: 'A scale is a series of notes in a specific order. The major scale is one of the most common scales in Western music and has a happy, bright sound. It\'s the "Do-Re-Mi-Fa-So-La-Ti-Do" sound, built on a pattern of Whole and Half steps: W-W-H-W-W-W-H.',
        quiz: [
          { id: 'q1', questionText: 'What is the pattern of whole (W) and half (H) steps for a major scale?', options: ['W-H-W-W-H-W-W', 'W-W-H-W-W-W-H', 'W-H-W-H-W-H-W', 'W-W-W-H-W-W-H'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'The sound of a major scale is generally described as:', options: ['Sad and dark', 'Happy and bright', 'Mysterious', 'Scary'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'music-6',
        title: 'The Minor Scale',
        content: 'The natural minor scale has a different pattern of whole and half steps (W-H-W-W-H-W-W) than the major scale. This different pattern gives it a sound that is often described as sad, serious, or melancholic.',
        quiz: [
          { id: 'q1', questionText: 'Compared to a major scale, a minor scale often sounds:', options: ['Happier', 'Sadder or more serious', 'Louder', 'Faster'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Do major and minor scales use the same pattern of whole and half steps?', options: ['Yes, always', 'No, they are different', 'Only sometimes', 'There are no patterns'], correctAnswerIndex: 1 },
        ],
      },
      {
        id: 'music-7',
        title: 'Introduction to Intervals',
        content: 'An interval is the distance in pitch between two notes. They are named with numbers (like 2nd, 3rd, 4th, 5th) based on how many letter names they are apart on the staff. Intervals are the building blocks of both melodies and chords.',
        quiz: [
          { id: 'q1', questionText: 'The distance between a C note and the E note directly above it is a:', options: ['2nd', '3rd', '4th', '5th'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'What is the term for the distance between two notes?', options: ['Clef', 'Chord', 'Interval', 'Scale'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'music-8',
        title: 'Building Chords',
        content: 'A chord is a combination of three or more notes played at the same time. The most basic chord is a triad, which is built by stacking two intervals of a third on top of a root note. Major and minor chords (triads) are the foundation of harmony in most music.',
        quiz: [
          { id: 'q1', questionText: 'A basic three-note chord is called a:', options: ['Scale', 'Interval', 'Triad', 'Melody'], correctAnswerIndex: 2 },
          { id: 'q2', questionText: 'How are chords typically built?', options: ['By playing random notes', 'By playing notes in a sequence', 'By stacking intervals on top of a root note', 'By playing only one note'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'music-9',
        title: 'Key Signatures',
        content: 'A key signature is a set of sharp (♯) or flat (♭) symbols placed on the staff at the beginning of a piece. It tells the musician which notes to consistently raise (sharp) or lower (flat) throughout the music, which establishes the key (like C Major or G Major).',
        quiz: [
          { id: 'q1', questionText: 'What does a sharp symbol (♯) do to a note?', options: ['Lowers its pitch', 'Raises its pitch', 'Makes it longer', 'Makes it silent'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'Where is the key signature located?', options: ['At the end of the music', 'In the middle of the staff', 'At the beginning of the staff', 'Above every note'], correctAnswerIndex: 2 },
        ],
      },
      {
        id: 'music-10',
        title: 'Dynamics and Tempo',
        content: 'Dynamics refer to the volume of the music (how loud or soft it is), often indicated by Italian terms like *piano* (soft) and *forte* (loud). Tempo is the speed of the music, indicated by terms like *adagio* (slow) and *allegro* (fast).',
        quiz: [
          { id: 'q1', questionText: 'The musical term for the speed of the music is:', options: ['Dynamics', 'Tempo', 'Harmony', 'Rhythm'], correctAnswerIndex: 1 },
          { id: 'q2', questionText: 'If you see a *p* (for *piano*) in the music, what should you do?', options: ['Play loudly', 'Play softly', 'Play faster', 'Stop playing'], correctAnswerIndex: 1 },
        ],
      },
    ],
  },
];


export const HOMEWORK_QUESTIONS: Homework[] = [
    {
        id: 'hw-1',
        subject: 'Algebra',
        question: 'Solve for x: 3(x + 2) = 21',
    },
    {
        id: 'hw-2',
        subject: 'U.S. History',
        question: 'What were the three main branches of government established by the U.S. Constitution, and what is the primary role of each?',
    },
    {
        id: 'hw-3',
        subject: 'Chemistry',
        question: 'Explain the difference between an ionic bond and a covalent bond, and provide an example of a molecule for each.',
    },
    {
        id: 'hw-4',
        subject: 'Creative Writing',
        question: 'Rewrite the following sentence using the "Show, Don\'t Tell" principle: "The boy was very scared."',
    }
];

export const AVATARS = [
    { id: 'avatar1', emoji: '🧑‍🎓', color: 'bg-sky-200' },
    { id: 'avatar2', emoji: '🧑‍🔬', color: 'bg-green-200' },
    { id: 'avatar3', emoji: '🧑‍🚀', color: 'bg-indigo-200' },
    { id: 'avatar4', emoji: '🧑‍🎨', color: 'bg-amber-200' },
    { id: 'avatar5', emoji: '🧑‍💻', color: 'bg-rose-200' },
    { id: 'avatar6', emoji: '🧐', color: 'bg-slate-200' },
];

const getTotalModulesInTopic = (topicId: string): number => {
    const topic = TOPICS.find(t => t.id === topicId);
    return topic ? topic.modules.length : 0;
};

export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 'first-step',
        title: 'First Step',
        description: 'Complete your very first lesson.',
        icon: 'footprint',
        check: (progress) => Object.values(progress).some(completed => completed.size > 0),
    },
    {
        id: 'curious-learner',
        title: 'Curious Learner',
        description: 'Complete a lesson in 3 different subjects.',
        icon: 'brain',
        check: (progress) => Object.keys(progress).filter(topicId => progress[topicId].size > 0).length >= 3,
    },
    {
        id: 'polymath',
        title: 'Polymath',
        description: 'Complete a lesson in 5 different subjects.',
        icon: 'star',
        check: (progress) => Object.keys(progress).filter(topicId => progress[topicId].size > 0).length >= 5,
    },
    {
        id: 'biology-adept',
        title: 'Biology Adept',
        description: 'Master the Biology Basics course.',
        icon: 'dna',
        check: (progress) => (progress['biology']?.size ?? 0) >= getTotalModulesInTopic('biology'),
    },
    {
        id: 'algebra-adept',
        title: 'Algebra Adept',
        description: 'Master the Algebra Foundations course.',
        icon: 'algebra',
        check: (progress) => (progress['algebra']?.size ?? 0) >= getTotalModulesInTopic('algebra'),
    },
    {
        id: 'physics-adept',
        title: 'Physics Adept',
        description: 'Master the Introduction to Physics course.',
        icon: 'rocket',
        check: (progress) => (progress['physics']?.size ?? 0) >= getTotalModulesInTopic('physics'),
    },
    {
        id: 'cs-adept',
        title: 'CS Adept',
        description: 'Master the Computer Science 101 course.',
        icon: 'computer',
        check: (progress) => (progress['cs']?.size ?? 0) >= getTotalModulesInTopic('cs'),
    },
    {
        id: 'unstoppable',
        title: 'Unstoppable',
        description: 'Complete 3 entire courses.',
        icon: 'trophy',
        check: (progress) => {
            const completedCourses = TOPICS.filter(topic => (progress[topic.id]?.size ?? 0) >= topic.modules.length);
            return completedCourses.length >= 3;
        }
    }
];