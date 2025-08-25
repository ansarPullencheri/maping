
import './App.css';

function App() {
  const data = ['item1','item2','item3'];
  return (
    <div className="App">
     <ul>
      {
        data.map((item)=>(
          <li>{item}</li>
        ))
      }
     </ul>
    </div>
  );
}

export default App;
