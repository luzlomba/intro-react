import './App.css'
import CardCharacter from './components/CardCharacter'
import Button from './components/Button'
import { cards } from './data/data'

function App() {
  return (
    <>
      <h1>Mundo Mágico de Harry Potter</h1>
      <Button label="Ver personajes" onClick={() => alert('¡Bienvenido a Hogwarts!')} />
      {cards.map((card, index) => (
        <CardCharacter
          key={index}
          name={card.name}
          house={card.house}
          actor={card.actor}
          image={card.image}
        />
      ))}
    </>
  )
}


export default App