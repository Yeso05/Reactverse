import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Gauge,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { label: "Components", to: "/topics#components" },
  { label: "Props", to: "/topics#props" },
  { label: "Hooks", to: "/topics#use-state" },
  { label: "Forms", to: "/topics#forms" },
  { label: "API", to: "/topics#axios" },
  { label: "CRM", to: "/topics#crud" },
];

const trendingTopics = [
  { label: "useState", to: "/topics#use-state" },
  { label: "useEffect", to: "/topics#use-effect" },
  { label: "Props", to: "/topics#props" },
  { label: "Axios", to: "/topics#axios" },
  { label: "CRUD", to: "/topics#crud" },
];

const featureCards = [
  {
    to: "/counter",
    icon: Gauge,
    title: "Counter practice",
    description:
      "Use state and click events to increment, decrement, and reset a number.",
    link: "Try the counter",
  },
  {
    to: "/topics",
    icon: BookOpen,
    title: "React topics",
    description:
      "Review your examples with short definitions and outputs you can interact with.",
    link: "View the lessons",
  },
  {
    to: "/crm",
    icon: Briefcase,
    title: "Mini CRM",
    description:
      "Add, search, update, and remove customer records in your browser.",
    link: "Manage customers",
  },
  {
    to: "/users",
    icon: Users,
    title: "User API demo",
    description:
      "Practise Axios requests with sample users from JSONPlaceholder.",
    link: "Browse sample users",
  },
];

const learningTopics = [
  "Components and props",
  "State and events",
  "Lists and conditional rendering",
  "useEffect, useRef and Axios",
];

function HomePage() {
  return (
    <main>
      <section className="hero hero-home">
        <div className="hero-copy">
          <span className="eyebrow">A hands-on React learning space</span>
          <h1>Learn React. Build Real Things.</h1>
          <p>
            Explore React concepts, practise interactive examples and build
            your own customer management application.
          </p>
          <div className="button-row">
            <Link className="button button-primary" to="/topics">
              <BookOpen size={17} aria-hidden="true" />
              <span>Explore React topics</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button-light" to="/crm">
              <Briefcase size={17} aria-hidden="true" />
              <span>Open Mini CRM</span>
            </Link>
          </div>
          <nav className="hero-categories" aria-label="Learning categories">
            {categories.map((category) => (
              <Link
                className="hero-category"
                key={category.label}
                to={category.to}
              >
                {category.label}
              </Link>
            ))}
          </nav>
          <div className="hero-trending">
            <span>Trending:</span>
            {trendingTopics.map((topic) => (
              <Link key={topic.label} to={topic.to}>
                {topic.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Choose a place to start</span>
            <h2>Build your React skills</h2>
          </div>
        </div>
        <div className="feature-grid">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link className="feature-card" to={card.to} key={card.to}>
                <span className="card-icon">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="card-link">
                  {card.link}
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="learning-strip">
        <div>
          <span className="eyebrow">What you will practise</span>
          <h2>React basics, connected together</h2>
        </div>
        <ul>
          {learningTopics.map((topic) => (
            <li key={topic}>
              <Check size={16} aria-hidden="true" />
              {topic}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default HomePage;
