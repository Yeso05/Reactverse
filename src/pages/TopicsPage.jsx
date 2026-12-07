import axios from "axios";
import {
  BookOpen,
  Boxes,
  Cloud,
  Clock,
  Database,
  FileCode,
  Focus,
  GitBranch,
  List,
  MousePointer,
  Pencil,
  Play,
  Plus,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ConditionalOperator from "../ConditionalOperator.jsx";
import Greeting from "../Greeting.js";
import Map1 from "../Map1.jsx";
import Message from "../message.js";
import OnChange from "../OnChange.jsx";
import Props from "../Props.jsx";
import UseRef from "../UseRef.jsx";

const usersUrl = "https://jsonplaceholder.typicode.com/users/1";

function TopicCard({
  id,
  title,
  definition,
  why,
  explanation,
  output,
  icon: Icon = BookOpen,
  children,
}) {
  return (
    <article className="topic-card" id={id}>
      <div className="topic-copy">
        <div className="topic-title">
          <span className="topic-icon">
            <Icon size={20} aria-hidden="true" />
          </span>
          <h2>{title}</h2>
        </div>
        <p><strong>Definition:</strong> {definition}</p>
        <p><strong>Why use it?</strong> {why}</p>
        <p>{explanation}</p>
        <p className="topic-output"><strong>Expected output:</strong> {output}</p>
      </div>
      <div className="topic-example">
        <span className="example-label">
          <Play size={13} aria-hidden="true" />
          Try it
        </span>
        {children}
      </div>
    </article>
  );
}

function StateExample() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p className="demo-number">{count}</p>
      <button
        className="button button-primary button-small"
        type="button"
        onClick={() => setCount(count + 1)}
      >
        Add one
      </button>
    </div>
  );
}

function ClickExample() {
  const [message, setMessage] = useState("Click the button to see a message.");

  return (
    <div>
      <p>{message}</p>
      <button
        className="button button-primary button-small"
        type="button"
        onClick={() => setMessage("You clicked the button!")}
      >
        Click me
      </button>
    </div>
  );
}

function EffectExample() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <p>Time updated by useEffect: {time || "Starting..."}</p>;
}

function AxiosExample() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadExampleUser() {
      try {
        const response = await axios.get(usersUrl);
        setUser(response.data);
      } catch {
        setError("Could not load the sample user.");
      } finally {
        setLoading(false);
      }
    }

    loadExampleUser();
  }, []);

  if (loading) {
    return <p>Loading a sample user...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return <p>Axios loaded: {user.name} — {user.email}</p>;
}

function TopicsPage() {
  return (
    <main className="page-container">
      <section className="page-intro">
        <span className="eyebrow">Learn by trying each example</span>
        <h1>React topics</h1>
        <p>
          Short explanations and working examples of the ideas used in this
          project.
        </p>
      </section>

      <div className="topic-list">
        <TopicCard
          id="components"
          title="Components"
          icon={Boxes}
          definition="A component is a reusable piece of a React page."
          why="Components help us split a page into smaller, easier-to-understand parts."
          explanation="Greeting and Message are separate components imported into this page."
          output="You will see two short greetings."
        >
          <Greeting />
          <Message />
        </TopicCard>

        <TopicCard
          id="props"
          title="Props"
          icon={UserRound}
          definition="Props are values passed from a parent component to a child component."
          why="Props let us reuse the same child component with different information."
          explanation="Student 1 renders Student 2 and passes a name, age, and course."
          output="Student 2's name, age, and course appear below Student 1."
        >
          <Props />
        </TopicCard>

        <TopicCard
          id="use-state"
          title="useState"
          icon={Plus}
          definition="useState remembers information while a component is on the screen."
          why="We use it when a value can change and the page should update."
          explanation="Click Add one to update the count."
          output="The number increases each time you click."
        >
          <StateExample />
        </TopicCard>

        <TopicCard
          title="onClick"
          icon={MousePointer}
          definition="onClick runs a function when a user clicks an element."
          why="It lets buttons respond to what the user does."
          explanation="The button changes the message when it is clicked."
          output="The message changes to “You clicked the button!”"
        >
          <ClickExample />
        </TopicCard>

        <TopicCard
          id="forms"
          title="onChange"
          icon={Pencil}
          definition="onChange runs when the value in an input changes."
          why="It helps React keep track of what someone types."
          explanation="Type in the input and watch the value update."
          output="The current text is shown below the input."
        >
          <OnChange label="Try typing: " />
        </TopicCard>

        <TopicCard
          title="map()"
          icon={List}
          definition="map() creates an item for every value in an array."
          why="It is a simple way to display a list of data."
          explanation="This example loops through an array of fruits."
          output="Apple, Banana, Mango, and Orange are displayed."
        >
          <Map1 />
        </TopicCard>

        <TopicCard
          title="Conditional rendering"
          icon={GitBranch}
          definition="Conditional rendering shows different content based on a value."
          why="It lets a page react to a choice or current state."
          explanation="Click the button to switch between two names."
          output="The displayed name changes between Alice and Bob."
        >
          <ConditionalOperator />
        </TopicCard>

        <TopicCard
          title="useRef"
          icon={Focus}
          definition="useRef can keep a reference to an element on the page."
          why="It is useful when we need to focus or access an input directly."
          explanation="Click Focus input to move the cursor into the text box."
          output="The input receives focus."
        >
          <UseRef />
        </TopicCard>

        <TopicCard
          id="use-effect"
          title="useEffect"
          icon={Clock}
          definition="useEffect runs code after React displays a component."
          why="It is useful for timers, loading data, and other outside actions."
          explanation="This example starts a clock when it appears and stops it when it leaves."
          output="The current time updates every second."
        >
          <EffectExample />
        </TopicCard>

        <TopicCard
          title="Import and export"
          icon={FileCode}
          definition="export makes code available to another file; import brings it in."
          why="It lets us keep components in separate, reusable files."
          explanation="This page imports and displays the existing Message component."
          output="You will see “Hello, Welcome to React!”"
        >
          <Message />
        </TopicCard>

        <TopicCard
          id="axios"
          title="Axios and useEffect"
          icon={Cloud}
          definition="Axios sends HTTP requests; useEffect can load data when a page opens."
          why="Together they let a React page get information from an API."
          explanation="This example requests one sample user from JSONPlaceholder."
          output="A sample user's name and email appear."
        >
          <AxiosExample />
        </TopicCard>

        <TopicCard
          id="crud"
          title="CRUD operations"
          icon={Database}
          definition="CRUD means Create, Read, Update, and Delete."
          why="These are the common actions used to manage records."
          explanation="Try the customer manager or the sample user page."
          output="Add, view, change, and remove customer or user records."
        >
          <div className="button-row">
            <Link className="button button-primary button-small" to="/crm">Open Mini CRM</Link>
            <Link className="button button-outline button-small" to="/users">Open Users</Link>
          </div>
        </TopicCard>
      </div>
    </main>
  );
}

export default TopicsPage;
