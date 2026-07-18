
import './App.css';
import About from './components/About';
import NavBar from './components/NavBar';
//import TextForm from './components/TextForm';

function App() {
  return (
    <>
      <NavBar title="TextUtils" abouttext="About TextUtils"/>
      <div className="container my-3">
        {/* <TextForm title="Enter your text here to analyze below"/> */}
        <About/>
      </div>
 
    </>
  );
}

export default App;
