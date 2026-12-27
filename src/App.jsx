import './App.css'
import Card from './components/card/Card'

function App() {
return (
  <div className="main-container">
    <Card name="Rahul" email="rahul@gmail.com" btnName="Submit"/>
    <Card name="Bala" email="bala@gmail.com" btnName="Submit"/>
    <Card name="Ganesh" email="ganesh@gmail.com" btnName="Submit"/>
  </div>
)
}


export default App

