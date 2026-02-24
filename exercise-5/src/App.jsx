import Card from "./components/Card";
import { cardInfo } from "./data";
function App() {
  return (
  <>
    <header>YEAR BOOK</header>
    <p>CADT GEN : 11</p>

    <main>
      <div className="cards-grid">
      {cardInfo.map((card, index) => (
        <Card key={index} card={card} />
      ))}
      </div>
    </main>
  </>
  );
}

export default App;
