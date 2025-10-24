import { InterviewQuestion } from "@/types/interview";

export const technicalQuestions: InterviewQuestion[] = [
  {
    id: "tech-1",
    category: "technical",
    difficulty: "easy",
    question: "What is the difference between var, let, and const in JavaScript?",
    hints: ["Think about scope", "Consider reassignment", "Hoisting behavior"],
    sampleAnswer: "var is function-scoped and can be redeclared, let is block-scoped and can be reassigned, const is block-scoped and cannot be reassigned. var is hoisted with undefined, let and const are hoisted but not initialized.",
    evaluationCriteria: ["Scope understanding", "Hoisting concept", "Practical usage", "Memory management"]
  },
  {
    id: "tech-2",
    category: "technical",
    difficulty: "medium",
    question: "Explain the concept of closures in JavaScript with an example.",
    hints: ["Inner functions", "Lexical scope", "Variable access"],
    sampleAnswer: "A closure is a function that has access to variables in its outer scope even after the outer function returns. Example: function outer(x) { return function inner(y) { return x + y; }; }",
    evaluationCriteria: ["Definition clarity", "Practical example", "Use cases", "Memory implications"]
  },
  {
    id: "tech-3",
    category: "technical",
    difficulty: "hard",
    question: "How would you optimize the performance of a React application?",
    hints: ["Memoization", "Code splitting", "Virtual DOM", "Bundle optimization"],
    sampleAnswer: "Use React.memo, useMemo, useCallback for memoization; implement code splitting with React.lazy; optimize bundle size; use proper key props; implement virtualization for large lists; optimize images and assets.",
    evaluationCriteria: ["Multiple techniques", "Real-world scenarios", "Best practices", "Performance metrics"]
  },
  {
    id: "tech-4",
    category: "technical",
    difficulty: "easy",
    question: "What is the difference between SQL and NoSQL databases?",
    hints: ["Data structure", "ACID properties", "Scalability"],
    sampleAnswer: "SQL databases are relational with structured schemas, ACID compliance, and use SQL for queries. NoSQL databases are non-relational, schema-flexible, and can be document, key-value, column, or graph-based.",
    evaluationCriteria: ["Structure understanding", "Use cases", "Examples", "Trade-offs"]
  },
  {
    id: "tech-5",
    category: "technical",
    difficulty: "medium",
    question: "Explain REST API principles and best practices.",
    hints: ["HTTP methods", "Status codes", "Resource naming", "Stateless"],
    sampleAnswer: "REST uses HTTP methods (GET, POST, PUT, DELETE), proper status codes, resource-based URLs, stateless communication, and JSON/XML for data exchange. Best practices include versioning, pagination, and proper error handling.",
    evaluationCriteria: ["HTTP methods", "Status codes", "Resource naming", "Security considerations"]
  },
  {
    id: "tech-6",
    category: "technical",
    difficulty: "easy",
    question: "What is the difference between == and === in JavaScript?",
    hints: ["Type coercion", "Strict equality", "Type checking"],
    sampleAnswer: "== performs type coercion before comparison, while === performs strict equality without type coercion. === is generally preferred for more predictable behavior.",
    evaluationCriteria: ["Type coercion understanding", "Best practices", "Edge cases"]
  },
  {
    id: "tech-7",
    category: "technical",
    difficulty: "medium",
    question: "Explain the concept of promises in JavaScript and how they differ from callbacks.",
    hints: ["Asynchronous programming", "Error handling", "Chaining"],
    sampleAnswer: "Promises represent eventual completion of async operations. They provide better error handling, avoid callback hell, and support chaining with .then() and .catch().",
    evaluationCriteria: ["Async programming", "Error handling", "Code readability", "Modern alternatives"]
  },
  {
    id: "tech-8",
    category: "technical",
    difficulty: "hard",
    question: "How does the Virtual DOM work in React and why is it beneficial?",
    hints: ["DOM manipulation", "Diffing algorithm", "Performance", "Reconciliation"],
    sampleAnswer: "Virtual DOM is a JavaScript representation of the real DOM. React creates a virtual DOM tree, compares it with previous version (diffing), and updates only the changed parts in the real DOM, improving performance.",
    evaluationCriteria: ["Concept understanding", "Performance benefits", "Implementation details", "Trade-offs"]
  },
  {
    id: "tech-9",
    category: "technical",
    difficulty: "medium",
    question: "What are microservices and what are their advantages and disadvantages?",
    hints: ["Architecture pattern", "Scalability", "Complexity", "Deployment"],
    sampleAnswer: "Microservices are small, independent services that communicate over APIs. Advantages: scalability, technology diversity, fault isolation. Disadvantages: complexity, network latency, data consistency challenges.",
    evaluationCriteria: ["Architecture understanding", "Trade-offs", "Use cases", "Implementation challenges"]
  },
  {
    id: "tech-10",
    category: "technical",
    difficulty: "easy",
    question: "What is Git and how does it differ from other version control systems?",
    hints: ["Version control", "Distributed", "Branching", "History"],
    sampleAnswer: "Git is a distributed version control system. Unlike centralized systems, every developer has a complete copy of the repository, enabling offline work and better branching/merging capabilities.",
    evaluationCriteria: ["Version control concepts", "Distributed vs centralized", "Branching strategies", "Collaboration"]
  },
  {
    id: "tech-11",
    category: "technical",
    difficulty: "medium",
    question: "Explain the SOLID principles in object-oriented programming.",
    hints: ["Design principles", "Code quality", "Maintainability", "Flexibility"],
    sampleAnswer: "SOLID: Single Responsibility (one reason to change), Open/Closed (open for extension, closed for modification), Liskov Substitution (subtypes must be substitutable), Interface Segregation (many specific interfaces), Dependency Inversion (depend on abstractions).",
    evaluationCriteria: ["Principle understanding", "Practical application", "Code examples", "Benefits"]
  },
  {
    id: "tech-12",
    category: "technical",
    difficulty: "hard",
    question: "How would you design a scalable web application architecture?",
    hints: ["Load balancing", "Caching", "Database scaling", "CDN"],
    sampleAnswer: "Use load balancers, implement horizontal scaling, add caching layers (Redis), use CDN for static assets, implement database sharding/replication, use microservices, implement monitoring and logging.",
    evaluationCriteria: ["Architecture design", "Scalability factors", "Technology choices", "Performance considerations"]
  },
  {
    id: "tech-13",
    category: "technical",
    difficulty: "easy",
    question: "What is the difference between GET and POST HTTP methods?",
    hints: ["Data transmission", "Caching", "Security", "Idempotency"],
    sampleAnswer: "GET retrieves data, is cacheable, parameters in URL, idempotent. POST sends data, not cacheable, data in request body, not idempotent, used for creating resources.",
    evaluationCriteria: ["HTTP understanding", "Use cases", "Security implications", "Best practices"]
  },
  {
    id: "tech-14",
    category: "technical",
    difficulty: "medium",
    question: "Explain the concept of dependency injection and its benefits.",
    hints: ["Design pattern", "Loose coupling", "Testability", "Flexibility"],
    sampleAnswer: "Dependency injection provides dependencies to objects rather than creating them internally. Benefits include loose coupling, easier testing, better maintainability, and increased flexibility.",
    evaluationCriteria: ["Pattern understanding", "Benefits", "Implementation", "Testing advantages"]
  },
  {
    id: "tech-15",
    category: "technical",
    difficulty: "hard",
    question: "How would you implement a rate limiting system for an API?",
    hints: ["Token bucket", "Sliding window", "Redis", "Distributed systems"],
    sampleAnswer: "Use token bucket or sliding window algorithms, implement with Redis for distributed systems, track requests per user/IP, return 429 status code when limit exceeded, consider different limits for different endpoints.",
    evaluationCriteria: ["Algorithm choice", "Implementation details", "Scalability", "Edge cases"]
  }
  ,
  {
    id: "tech-16",
    category: "technical",
    difficulty: "medium",
    question: "What is CORS and how do you handle it in a web application?",
    hints: ["Cross-Origin", "Headers", "Server config"],
    sampleAnswer: "CORS (Cross-Origin Resource Sharing) controls how browsers access resources from different origins. Handle it by setting appropriate Access-Control-Allow-* headers on the server or using proxying and allowed origin lists.",
    evaluationCriteria: ["Security understanding", "Header configuration", "Deployment considerations"]
  },
  {
    id: "tech-17",
    category: "technical",
    difficulty: "easy",
    question: "Explain event loop in Node.js.",
    hints: ["Call stack", "Callback queue", "Async tasks"],
    sampleAnswer: "The event loop handles async callbacks in Node.js. It processes the call stack and moves tasks from the callback queue when the stack is empty, enabling non-blocking I/O.",
    evaluationCriteria: ["Core concept", "Async understanding", "Real-world implications"]
  },
  {
    id: "tech-18",
    category: "technical",
    difficulty: "medium",
    question: "What is WebAssembly and when would you use it?",
    hints: ["Binary format", "Performance", "Use cases"],
    sampleAnswer: "WebAssembly is a binary instruction format for the web that enables near-native performance for compute-heavy tasks. Use it for performance-critical modules like audio/video processing or complex algorithms.",
    evaluationCriteria: ["Understanding", "Use cases", "Performance trade-offs"]
  },
  {
    id: "tech-19",
    category: "technical",
    difficulty: "hard",
    question: "How do you ensure data consistency across distributed databases?",
    hints: ["Consensus", "Transactions", "Eventual consistency"],
    sampleAnswer: "Use consensus algorithms, distributed transactions where possible, idempotent operations, event sourcing, and design for eventual consistency with clear reconciliation strategies.",
    evaluationCriteria: ["Distributed systems knowledge", "Trade-offs", "Practical strategies"]
  },
  {
    id: "tech-20",
    category: "technical",
    difficulty: "medium",
    question: "Explain containerization and benefits of Docker.",
    hints: ["Isolation", "Images", "Portability"],
    sampleAnswer: "Containerization packages apps with their dependencies for consistent environments. Docker provides lightweight isolation, fast startup, and portability across environments, improving CI/CD.",
    evaluationCriteria: ["Concept clarity", "Benefits", "Use in CI/CD"]
  }
];

export const behavioralQuestions: InterviewQuestion[] = [
  {
    id: "behav-1",
    category: "behavioral",
    difficulty: "easy",
    question: "Tell me about yourself.",
    hints: ["Professional background", "Skills", "Career goals", "Keep it concise"],
    sampleAnswer: "I'm a software engineer with 3 years of experience in full-stack development. I specialize in React and Node.js, and I'm passionate about building scalable applications. I'm looking to join a company where I can contribute to meaningful projects and continue growing my technical skills.",
    evaluationCriteria: ["Clarity", "Relevance", "Confidence", "Structure"]
  },
  {
    id: "behav-2",
    category: "behavioral",
    difficulty: "medium",
    question: "Describe a challenging project you worked on and how you overcame obstacles.",
    hints: ["Use STAR method", "Specific examples", "Technical challenges", "Results"],
    sampleAnswer: "I worked on migrating a legacy system to microservices. The main challenge was data consistency. I overcame this by implementing event-driven architecture with proper error handling and rollback mechanisms, resulting in 40% improved performance.",
    evaluationCriteria: ["Problem-solving", "Initiative", "Results", "Technical depth"]
  },
  {
    id: "behav-3",
    category: "behavioral",
    difficulty: "medium",
    question: "How do you handle conflicts with team members?",
    hints: ["Communication", "Empathy", "Resolution strategy", "Professional approach"],
    sampleAnswer: "I believe in open communication and understanding different perspectives. I would schedule a private discussion to understand the root cause, find common ground, and work towards a solution that benefits the team and project goals.",
    evaluationCriteria: ["Communication", "Empathy", "Resolution strategy", "Professionalism"]
  },
  {
    id: "behav-4",
    category: "behavioral",
    difficulty: "easy",
    question: "What are your greatest strengths and weaknesses?",
    hints: ["Self-awareness", "Honesty", "Growth mindset", "Relevant examples"],
    sampleAnswer: "My strength is problem-solving and learning new technologies quickly. My weakness is sometimes being too detail-oriented, which can slow down initial progress, but I've learned to balance perfectionism with delivery timelines.",
    evaluationCriteria: ["Self-awareness", "Honesty", "Growth mindset", "Relevance"]
  },
  {
    id: "behav-5",
    category: "behavioral",
    difficulty: "hard",
    question: "Describe a time when you failed and what you learned from it.",
    hints: ["Accountability", "Learning", "Resilience", "Specific example"],
    sampleAnswer: "I once deployed code without proper testing that caused a production issue. I immediately took responsibility, fixed the issue, and implemented automated testing to prevent similar failures. This taught me the importance of thorough testing and proper deployment processes.",
    evaluationCriteria: ["Accountability", "Learning", "Resilience", "Prevention measures"]
  },
  {
    id: "behav-6",
    category: "behavioral",
    difficulty: "medium",
    question: "How do you prioritize tasks when you have multiple deadlines?",
    hints: ["Time management", "Prioritization", "Communication", "Tools"],
    sampleAnswer: "I use the Eisenhower Matrix to categorize tasks by urgency and importance. I communicate with stakeholders about realistic timelines and negotiate deadlines when necessary. I also break large tasks into smaller, manageable chunks.",
    evaluationCriteria: ["Time management", "Prioritization skills", "Communication", "Organization"]
  },
  {
    id: "behav-7",
    category: "behavioral",
    difficulty: "easy",
    question: "Why do you want to work for our company?",
    hints: ["Research the company", "Align with values", "Specific reasons", "Genuine interest"],
    sampleAnswer: "I'm impressed by your company's innovative approach to solving complex problems and your commitment to employee growth. The opportunity to work with cutting-edge technologies and contribute to products that impact millions of users aligns perfectly with my career goals.",
    evaluationCriteria: ["Company research", "Genuine interest", "Alignment", "Specificity"]
  },
  {
    id: "behav-8",
    category: "behavioral",
    difficulty: "medium",
    question: "Describe a time when you had to learn something new quickly.",
    hints: ["Learning ability", "Resourcefulness", "Time management", "Results"],
    sampleAnswer: "When our team needed to implement GraphQL, I had no prior experience. I spent evenings learning through documentation and tutorials, built a small prototype, and successfully implemented it within two weeks, improving our API performance by 30%.",
    evaluationCriteria: ["Learning ability", "Resourcefulness", "Time management", "Results"]
  },
  {
    id: "behav-9",
    category: "behavioral",
    difficulty: "hard",
    question: "Tell me about a time when you had to work with a difficult team member.",
    hints: ["Conflict resolution", "Professionalism", "Team dynamics", "Outcome"],
    sampleAnswer: "I worked with a colleague who was resistant to code reviews. I approached them privately, explained the benefits, and offered to review their code first. This built trust, and they became one of our most thorough reviewers.",
    evaluationCriteria: ["Conflict resolution", "Professionalism", "Team building", "Positive outcome"]
  },
  {
    id: "behav-10",
    category: "behavioral",
    difficulty: "easy",
    question: "What motivates you in your work?",
    hints: ["Intrinsic motivation", "Values", "Goals", "Passion"],
    sampleAnswer: "I'm motivated by solving complex problems and seeing the impact of my work on users. I enjoy the continuous learning aspect of technology and the collaborative nature of software development.",
    evaluationCriteria: ["Intrinsic motivation", "Values alignment", "Passion", "Authenticity"]
  },
  {
    id: "behav-11",
    category: "behavioral",
    difficulty: "medium",
    question: "How do you stay updated with the latest technology trends?",
    hints: ["Learning habits", "Resources", "Community involvement", "Practical application"],
    sampleAnswer: "I follow tech blogs, participate in online communities, attend meetups, and work on personal projects. I also take online courses and contribute to open-source projects to stay hands-on with new technologies.",
    evaluationCriteria: ["Learning habits", "Resource utilization", "Community involvement", "Practical application"]
  },
  {
    id: "behav-12",
    category: "behavioral",
    difficulty: "hard",
    question: "Describe a situation where you had to make a difficult technical decision.",
    hints: ["Decision-making process", "Trade-offs", "Stakeholder communication", "Outcome"],
    sampleAnswer: "I had to choose between two database solutions for a high-traffic application. I analyzed performance benchmarks, scalability requirements, and team expertise. I chose PostgreSQL over MongoDB due to ACID compliance needs and presented the decision with clear reasoning to stakeholders.",
    evaluationCriteria: ["Decision-making process", "Analysis skills", "Communication", "Technical judgment"]
  },
  {
    id: "behav-13",
    category: "behavioral",
    difficulty: "medium",
    question: "How do you handle feedback and criticism?",
    hints: ["Openness", "Growth mindset", "Action orientation", "Examples"],
    sampleAnswer: "I view feedback as an opportunity for growth. I listen actively, ask clarifying questions, and create action plans to address areas for improvement. I also seek regular feedback to continuously improve my performance.",
    evaluationCriteria: ["Openness", "Growth mindset", "Action orientation", "Self-improvement"]
  },
  {
    id: "behav-14",
    category: "behavioral",
    difficulty: "easy",
    question: "What are your career goals for the next 5 years?",
    hints: ["Long-term planning", "Growth aspirations", "Company alignment", "Realistic goals"],
    sampleAnswer: "I want to become a senior software engineer and eventually a technical lead. I plan to deepen my expertise in cloud technologies and gain experience in system architecture design while mentoring junior developers.",
    evaluationCriteria: ["Long-term planning", "Growth aspirations", "Company alignment", "Realistic goals"]
  },
  {
    id: "behav-15",
    category: "behavioral",
    difficulty: "hard",
    question: "Tell me about a time when you had to lead a project or initiative.",
    hints: ["Leadership skills", "Project management", "Team coordination", "Results"],
    sampleAnswer: "I led the migration of our legacy system to a modern architecture. I coordinated with 5 team members, created project timelines, conducted regular standups, and ensured smooth communication between stakeholders. The project was completed on time with zero downtime.",
    evaluationCriteria: ["Leadership skills", "Project management", "Team coordination", "Results"]
  }
  ,
  {
    id: "behav-16",
    category: "behavioral",
    difficulty: "medium",
    question: "Describe a time you mentored a junior colleague.",
    hints: ["Coaching", "Knowledge transfer", "Patience"],
    sampleAnswer: "I mentored a junior dev by pairing on tasks, providing resources, and reviewing progress weekly. Over months they improved confidence and delivered independent modules.",
    evaluationCriteria: ["Coaching approach", "Results", "Communication"]
  },
  {
    id: "behav-17",
    category: "behavioral",
    difficulty: "easy",
    question: "How do you stay organized when juggling multiple responsibilities?",
    hints: ["Tools", "Prioritization", "Routines"],
    sampleAnswer: "I use task managers, prioritize with deadlines, and block time for deep work. Regular reviews keep me aligned with priorities.",
    evaluationCriteria: ["Organization", "Tools", "Practical examples"]
  },
  {
    id: "behav-18",
    category: "behavioral",
    difficulty: "medium",
    question: "Give an example when you improved a process at work.",
    hints: ["Process mapping", "Metrics", "Change management"],
    sampleAnswer: "I introduced a CI pipeline and code review checklist which reduced bugs by 30% and improved deployment reliability.",
    evaluationCriteria: ["Problem identification", "Implementation", "Impact"]
  },
  {
    id: "behav-19",
    category: "behavioral",
    difficulty: "hard",
    question: "Describe a time you managed stakeholders with conflicting interests.",
    hints: ["Communication", "Negotiation", "Compromise"],
    sampleAnswer: "I facilitated workshops to align priorities, documented trade-offs, and negotiated a phased approach that satisfied key stakeholders.",
    evaluationCriteria: ["Stakeholder management", "Negotiation", "Outcome"]
  },
  {
    id: "behav-20",
    category: "behavioral",
    difficulty: "easy",
    question: "How do you measure success in your projects?",
    hints: ["KPIs", "Outcomes", "User impact"],
    sampleAnswer: "I measure success via KPIs tied to user impact, performance metrics, and delivery milestones. Regular feedback ensures alignment.",
    evaluationCriteria: ["Outcome focus", "Metrics", "Clarity"]
  }
];

export const hrQuestions: InterviewQuestion[] = [
  {
    id: "hr-1",
    category: "hr",
    difficulty: "easy",
    question: "Why do you want to work for our company?",
    hints: ["Research the company", "Align with values", "Specific reasons", "Genuine interest"],
    sampleAnswer: "I'm impressed by your company's innovative approach to solving complex problems and your commitment to employee growth. The opportunity to work with cutting-edge technologies and contribute to products that impact millions of users aligns perfectly with my career goals.",
    evaluationCriteria: ["Company knowledge", "Genuine interest", "Cultural fit", "Specificity"]
  },
  {
    id: "hr-2",
    category: "hr",
    difficulty: "easy",
    question: "What are your salary expectations?",
    hints: ["Market research", "Flexibility", "Confidence", "Range approach"],
    sampleAnswer: "Based on my research of the market and my experience level, I'm looking for a salary in the range of $X to $Y. However, I'm open to discussing the total compensation package including benefits, equity, and growth opportunities.",
    evaluationCriteria: ["Market research", "Flexibility", "Confidence", "Professional approach"]
  },
  {
    id: "hr-3",
    category: "hr",
    difficulty: "medium",
    question: "Where do you see yourself in 5 years?",
    hints: ["Career goals", "Ambition", "Realistic planning", "Company alignment"],
    sampleAnswer: "In 5 years, I see myself as a senior software engineer or technical lead, having contributed significantly to major projects. I'd like to have mentored junior developers and gained expertise in system architecture and cloud technologies.",
    evaluationCriteria: ["Career goals", "Ambition", "Realistic planning", "Company alignment"]
  },
  {
    id: "hr-4",
    category: "hr",
    difficulty: "easy",
    question: "Why should we hire you?",
    hints: ["Unique value", "Skills alignment", "Confidence", "Specific examples"],
    sampleAnswer: "I bring a unique combination of technical skills, problem-solving ability, and collaborative mindset. My experience with modern technologies and track record of delivering quality solutions under tight deadlines makes me a valuable addition to your team.",
    evaluationCriteria: ["Unique value", "Skills alignment", "Confidence", "Specific examples"]
  },
  {
    id: "hr-5",
    category: "hr",
    difficulty: "medium",
    question: "What is your notice period and when can you join?",
    hints: ["Honesty", "Flexibility", "Professionalism", "Commitment"],
    sampleAnswer: "My notice period is 2 weeks, and I can join immediately after that. I'm committed to ensuring a smooth transition of my current responsibilities and would be happy to discuss any flexibility needed for the start date.",
    evaluationCriteria: ["Honesty", "Flexibility", "Professionalism", "Commitment"]
  },
  {
    id: "hr-6",
    category: "hr",
    difficulty: "easy",
    question: "Do you have any questions for us?",
    hints: ["Company culture", "Role details", "Growth opportunities", "Team dynamics"],
    sampleAnswer: "I'd like to know more about the team structure, the technologies you're planning to adopt, and the growth opportunities available. Also, what does success look like in this role?",
    evaluationCriteria: ["Engagement", "Relevant questions", "Interest", "Preparation"]
  },
  {
    id: "hr-7",
    category: "hr",
    difficulty: "medium",
    question: "How do you handle work-life balance?",
    hints: ["Time management", "Priorities", "Flexibility", "Well-being"],
    sampleAnswer: "I believe in maintaining a healthy work-life balance. I'm efficient with my time, set clear boundaries, and communicate my availability. I'm flexible when needed for important deadlines but also ensure I recharge to maintain productivity.",
    evaluationCriteria: ["Time management", "Priorities", "Flexibility", "Well-being"]
  },
  {
    id: "hr-8",
    category: "hr",
    difficulty: "easy",
    question: "What type of work environment do you prefer?",
    hints: ["Collaboration", "Independence", "Structure", "Culture"],
    sampleAnswer: "I thrive in collaborative environments where I can learn from others and contribute to team success. I appreciate clear communication, supportive management, and opportunities for growth and innovation.",
    evaluationCriteria: ["Environment preference", "Collaboration", "Growth mindset", "Cultural fit"]
  },
  {
    id: "hr-9",
    category: "hr",
    difficulty: "medium",
    question: "How do you handle stress and pressure?",
    hints: ["Coping strategies", "Time management", "Support systems", "Resilience"],
    sampleAnswer: "I handle stress by breaking down large tasks, prioritizing effectively, and maintaining open communication with my team. I also ensure I take breaks and maintain my physical and mental well-being through regular exercise and hobbies.",
    evaluationCriteria: ["Coping strategies", "Time management", "Support systems", "Resilience"]
  },
  {
    id: "hr-10",
    category: "hr",
    difficulty: "easy",
    question: "What are your hobbies and interests outside of work?",
    hints: ["Personality", "Balance", "Passion", "Diversity"],
    sampleAnswer: "I enjoy hiking, reading tech blogs, and working on personal coding projects. I also volunteer at a local coding bootcamp, teaching programming basics to beginners, which helps me stay connected to the community.",
    evaluationCriteria: ["Personality", "Balance", "Passion", "Community involvement"]
  },
  {
    id: "hr-11",
    category: "hr",
    difficulty: "medium",
    question: "How do you stay motivated during challenging projects?",
    hints: ["Motivation strategies", "Goal setting", "Team support", "Learning"],
    sampleAnswer: "I stay motivated by focusing on the end goal and the impact of the project. I break down challenges into smaller milestones, celebrate progress, and lean on team support when needed. I also view challenges as learning opportunities.",
    evaluationCriteria: ["Motivation strategies", "Goal setting", "Team support", "Learning mindset"]
  },
  {
    id: "hr-12",
    category: "hr",
    difficulty: "hard",
    question: "Describe a time when you had to adapt to a significant change at work.",
    hints: ["Adaptability", "Change management", "Positive attitude", "Results"],
    sampleAnswer: "When our company switched to remote work, I had to quickly adapt my communication style and workflow. I implemented new tools for collaboration, established regular check-ins with my team, and maintained productivity while supporting my colleagues through the transition.",
    evaluationCriteria: ["Adaptability", "Change management", "Positive attitude", "Results"]
  },
  {
    id: "hr-13",
    category: "hr",
    difficulty: "easy",
    question: "What do you know about our company culture?",
    hints: ["Research", "Company values", "Cultural fit", "Genuine interest"],
    sampleAnswer: "I've researched your company and I'm impressed by your commitment to innovation, employee development, and work-life balance. Your values around collaboration and continuous learning align perfectly with my own professional philosophy.",
    evaluationCriteria: ["Research", "Company values", "Cultural fit", "Genuine interest"]
  },
  {
    id: "hr-14",
    category: "hr",
    difficulty: "medium",
    question: "How do you approach continuous learning and professional development?",
    hints: ["Learning habits", "Resources", "Goals", "Application"],
    sampleAnswer: "I'm committed to continuous learning through online courses, tech conferences, and hands-on projects. I set quarterly learning goals, seek feedback regularly, and apply new knowledge in my work to stay current with industry trends.",
    evaluationCriteria: ["Learning habits", "Resources", "Goals", "Application"]
  },
  {
    id: "hr-15",
    category: "hr",
    difficulty: "easy",
    question: "What would you do in your first 30 days if hired?",
    hints: ["Onboarding", "Learning", "Contribution", "Integration"],
    sampleAnswer: "In my first 30 days, I'd focus on understanding the codebase, team dynamics, and company processes. I'd schedule meetings with key stakeholders, complete any necessary training, and aim to make my first small contribution to demonstrate my understanding.",
    evaluationCriteria: ["Onboarding approach", "Learning focus", "Contribution mindset", "Integration"]
  }
  ,
  {
    id: "hr-16",
    category: "hr",
    difficulty: "medium",
    question: "How do you evaluate company culture during interviews?",
    hints: ["Questions to ask", "Observation", "Values"],
    sampleAnswer: "I ask about team rituals, growth opportunities, and how feedback is given. I also observe interactions and ask about recent company initiatives.",
    evaluationCriteria: ["Practical approach", "Awareness", "Culture-fit thinking"]
  },
  {
    id: "hr-17",
    category: "hr",
    difficulty: "easy",
    question: "How do you approach career development conversations with your manager?",
    hints: ["Goals", "Feedback", "Action plan"],
    sampleAnswer: "I prepare clear goals, ask for feedback, and propose an action plan with milestones and support needed.",
    evaluationCriteria: ["Preparation", "Communication", "Follow-through"]
  },
  {
    id: "hr-18",
    category: "hr",
    difficulty: "medium",
    question: "Describe how you would negotiate benefits as part of an offer.",
    hints: ["Prioritization", "Market research", "Flexible options"],
    sampleAnswer: "I prioritize must-haves, research market standards, and discuss flexible components like remote days, bonuses, or training budgets.",
    evaluationCriteria: ["Negotiation approach", "Research", "Professionalism"]
  },
  {
    id: "hr-19",
    category: "hr",
    difficulty: "hard",
    question: "How would you handle a performance improvement plan for a team member?",
    hints: ["Coaching", "Documentation", "Clear goals"],
    sampleAnswer: "I would set clear measurable goals, provide regular coaching, document progress, and ensure resources are available. Regular check-ins and adjustments help the team member succeed.",
    evaluationCriteria: ["Compassion", "Structure", "Outcome focus"]
  },
  {
    id: "hr-20",
    category: "hr",
    difficulty: "easy",
    question: "What benefits are most important to you?",
    hints: ["Priorities", "Work-life balance", "Career growth"],
    sampleAnswer: "I value health benefits, flexible work arrangements, and opportunities for continuous learning and career growth.",
    evaluationCriteria: ["Clarity", "Alignment", "Reasoning"]
  }
];

export const codingQuestions: InterviewQuestion[] = [
  {
    id: "code-1",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to reverse a string.",
    hints: ["Use built-in methods", "Or iterate backwards", "Consider edge cases"],
    sampleAnswer: "function reverseString(str) { return str.split('').reverse().join(''); } // Or: let reversed = ''; for(let i = str.length-1; i >= 0; i--) { reversed += str[i]; } return reversed;",
    evaluationCriteria: ["Code correctness", "Optimization", "Edge cases", "Multiple approaches"]
  },
  {
    id: "code-2",
    category: "coding",
    difficulty: "medium",
    question: "Implement a function to find the longest palindrome in a string.",
    hints: ["Expand around centers", "Check all possible centers", "Time complexity"],
    sampleAnswer: "Use expand around centers approach - check each character and between characters as potential centers, expand outward while characters match, keep track of longest palindrome found.",
    evaluationCriteria: ["Algorithm choice", "Time complexity", "Code quality", "Edge cases"]
  },
  {
    id: "code-3",
    category: "coding",
    difficulty: "hard",
    question: "Design and implement an LRU (Least Recently Used) cache.",
    hints: ["Data structure choice", "Hash map + Doubly linked list", "O(1) operations"],
    sampleAnswer: "Use HashMap for O(1) access and Doubly Linked List for O(1) insertion/deletion. When accessing, move to head. When capacity exceeded, remove tail.",
    evaluationCriteria: ["Data structure choice", "Optimization", "Complete implementation", "Time complexity"]
  },
  {
    id: "code-4",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to check if a number is prime.",
    hints: ["Check divisibility", "Optimize with square root", "Edge cases"],
    sampleAnswer: "function isPrime(n) { if(n < 2) return false; for(let i = 2; i <= Math.sqrt(n); i++) { if(n % i === 0) return false; } return true; }",
    evaluationCriteria: ["Correctness", "Optimization", "Edge cases", "Code clarity"]
  },
  {
    id: "code-5",
    category: "coding",
    difficulty: "medium",
    question: "Implement a binary search algorithm.",
    hints: ["Divide and conquer", "Sorted array requirement", "Time complexity"],
    sampleAnswer: "function binarySearch(arr, target) { let left = 0, right = arr.length - 1; while(left <= right) { let mid = Math.floor((left + right) / 2); if(arr[mid] === target) return mid; else if(arr[mid] < target) left = mid + 1; else right = mid - 1; } return -1; }",
    evaluationCriteria: ["Algorithm understanding", "Time complexity", "Code quality", "Edge cases"]
  },
  {
    id: "code-6",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to find the factorial of a number.",
    hints: ["Recursive or iterative", "Base case", "Edge cases"],
    sampleAnswer: "function factorial(n) { if(n <= 1) return 1; return n * factorial(n-1); } // Or iterative: let result = 1; for(let i = 2; i <= n; i++) result *= i; return result;",
    evaluationCriteria: ["Correctness", "Approach choice", "Edge cases", "Code clarity"]
  },
  {
    id: "code-7",
    category: "coding",
    difficulty: "medium",
    question: "Implement a function to merge two sorted arrays.",
    hints: ["Two pointers", "Compare elements", "Handle remaining elements"],
    sampleAnswer: "Use two pointers, compare elements from both arrays, add smaller to result, increment pointer, continue until one array exhausted, then add remaining elements.",
    evaluationCriteria: ["Algorithm choice", "Implementation", "Time complexity", "Edge cases"]
  },
  {
    id: "code-8",
    category: "coding",
    difficulty: "hard",
    question: "Design a system to implement a rate limiter.",
    hints: ["Token bucket", "Sliding window", "Data structures"],
    sampleAnswer: "Use sliding window counter or token bucket algorithm. Track requests per user/IP in time windows, check limits before processing requests, return 429 when exceeded.",
    evaluationCriteria: ["Algorithm choice", "Implementation", "Scalability", "Edge cases"]
  },
  {
    id: "code-9",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to check if two strings are anagrams.",
    hints: ["Character frequency", "Sorting", "Hash map"],
    sampleAnswer: "function isAnagram(s1, s2) { if(s1.length !== s2.length) return false; return s1.split('').sort().join('') === s2.split('').sort().join(''); }",
    evaluationCriteria: ["Correctness", "Approach", "Time complexity", "Edge cases"]
  },
  {
    id: "code-10",
    category: "coding",
    difficulty: "medium",
    question: "Implement a function to find the longest common subsequence.",
    hints: ["Dynamic programming", "2D array", "Bottom-up approach"],
    sampleAnswer: "Use DP with 2D array. If characters match, dp[i][j] = dp[i-1][j-1] + 1. Otherwise, dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
    evaluationCriteria: ["Algorithm understanding", "Implementation", "Time complexity", "Space optimization"]
  },
  {
    id: "code-11",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to remove duplicates from an array.",
    hints: ["Set data structure", "Filter method", "Multiple approaches"],
    sampleAnswer: "function removeDuplicates(arr) { return [...new Set(arr)]; } // Or: return arr.filter((item, index) => arr.indexOf(item) === index);",
    evaluationCriteria: ["Correctness", "Approach choice", "Time complexity", "Code clarity"]
  },
  {
    id: "code-12",
    category: "coding",
    difficulty: "medium",
    question: "Implement a function to find the maximum subarray sum (Kadane's algorithm).",
    hints: ["Dynamic programming", "Track current and global max", "Handle negative numbers"],
    sampleAnswer: "let maxSoFar = arr[0], maxEndingHere = arr[0]; for(let i = 1; i < arr.length; i++) { maxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]); maxSoFar = Math.max(maxSoFar, maxEndingHere); } return maxSoFar;",
    evaluationCriteria: ["Algorithm understanding", "Implementation", "Time complexity", "Edge cases"]
  },
  {
    id: "code-13",
    category: "coding",
    difficulty: "hard",
    question: "Design a data structure that supports insert, delete, and getRandom in O(1) time.",
    hints: ["Array + HashMap", "Swap with last element", "Maintain indices"],
    sampleAnswer: "Use array for random access and HashMap to store value->index mapping. For delete, swap with last element and update HashMap.",
    evaluationCriteria: ["Data structure design", "Implementation", "Time complexity", "Edge cases"]
  },
  {
    id: "code-14",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to check if a string is a palindrome.",
    hints: ["Two pointers", "Case insensitive", "Remove non-alphanumeric"],
    sampleAnswer: "function isPalindrome(s) { s = s.toLowerCase().replace(/[^a-z0-9]/g, ''); let left = 0, right = s.length - 1; while(left < right) { if(s[left] !== s[right]) return false; left++; right--; } return true; }",
    evaluationCriteria: ["Correctness", "Edge cases", "Optimization", "Code clarity"]
  },
  {
    id: "code-15",
    category: "coding",
    difficulty: "medium",
    question: "Implement a function to find the kth largest element in an array.",
    hints: ["Quick select", "Heap", "Sorting"],
    sampleAnswer: "Use quick select algorithm - partition array around pivot, if pivot is kth largest, return it. Otherwise, recurse on appropriate side.",
    evaluationCriteria: ["Algorithm choice", "Implementation", "Time complexity", "Space complexity"]
  }
  ,
  {
    id: "code-16",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to flatten a nested array by one level.",
    hints: ["Array methods", "Recursion for deeper flatten"],
    sampleAnswer: "function flattenOnce(arr) { return arr.reduce((acc, val) => acc.concat(val), []); }",
    evaluationCriteria: ["Correctness", "Edge cases", "Readability"]
  },
  {
    id: "code-17",
    category: "coding",
    difficulty: "medium",
    question: "Implement topological sort for a directed acyclic graph.",
    hints: ["DFS", "Kahn's algorithm", "Cycle detection"],
    sampleAnswer: "Use DFS post-order or Kahn's algorithm using in-degree queue to produce a topological ordering for DAGs.",
    evaluationCriteria: ["Algorithm understanding", "Implementation", "Cycle handling"]
  },
  {
    id: "code-18",
    category: "coding",
    difficulty: "hard",
    question: "Design an algorithm to find duplicates in a stream of data with limited memory.",
    hints: ["Bloom filter", "Approximate methods", "Memory constraints"],
    sampleAnswer: "Use probabilistic data structures like Bloom filters to detect probable duplicates with low memory, accepting false positives but no false negatives.",
    evaluationCriteria: ["Memory-aware design", "Trade-offs", "Practicality"]
  },
  {
    id: "code-19",
    category: "coding",
    difficulty: "easy",
    question: "Write a function to rotate an array by k positions.",
    hints: ["Reverse trick", "Modulus"],
    sampleAnswer: "Use three reverses: reverse whole array, reverse first k, reverse remaining, handling k = k % n.",
    evaluationCriteria: ["Correctness", "Edge cases", "Optimization"]
  },
  {
    id: "code-20",
    category: "coding",
    difficulty: "medium",
    question: "Implement merging k sorted linked lists.",
    hints: ["Min-heap", "Divide and conquer", "Complexity"],
    sampleAnswer: "Use a min-heap to pick smallest head among k lists or use divide-and-conquer to merge pairs, achieving O(N log k) time.",
    evaluationCriteria: ["Algorithm choice", "Complexity", "Implementation details"]
  }
];

export const getAllQuestions = (): InterviewQuestion[] => [
  ...technicalQuestions,
  ...behavioralQuestions,
  ...hrQuestions,
  ...codingQuestions,
];

export const getQuestionsByCategory = (category: InterviewQuestion["category"]) => {
  return getAllQuestions().filter(q => q.category === category);
};

export const getQuestionsByDifficulty = (difficulty: InterviewQuestion["difficulty"]) => {
  return getAllQuestions().filter(q => q.difficulty === difficulty);
};
