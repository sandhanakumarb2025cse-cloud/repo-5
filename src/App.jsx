import "./App.css";

function FoodCard(props) {
  return (
    <div className="card">
      <span className="badge">New</span>

      <h2>{props.food}</h2>
      <p>₹{props.price}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Food Menu</h1>

      <div className="container">
        <FoodCard food="Pizza" price="250" />
        <FoodCard food="Burger" price="150" />
        <FoodCard food="Dosa" price="100" />
      </div>
    </div>
  );
}

export default App;