function Map1() {
  const fruits = ["Apple", "Banana", "Mango", "Orange"];

  return fruits.map((fruit) => (
    <p key={fruit}>{fruit}</p>
  ));
}

export default Map1;
