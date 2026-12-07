function Student2({ name, age, course }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
    </div>
  );
}

function Student1() {
  return (
    <section>
      <h2>Student 1</h2>
      <p>Age: 20</p>
      <p>Course: Computer Science</p>
      <Student2 name="Student 2" age={21} course="Information Technology" />
    </section>
  );
}

function Props() {
  return (
    <section>
      <h3>Students</h3>
      <Student1 />
    </section>
  );
}

export default Props;
