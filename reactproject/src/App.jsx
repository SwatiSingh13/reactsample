import Welcome from './Welcome';
import Message from './Message';
import Login from './Login';
import { useState } from "react";
 
function App() {
     function handleChange(event) {
    console.log(event.target.value); 
     }
  function greet(name) {
    alert("Hello " + name);
  }
 const isLoggedIn = true;
  const isStudent = true;
  const [showMessage, setShowMessage] = useState(true);
  const numbers = [10, 20, 30];
 
const doubled = numbers.map((number) => {
  return number * 2;})
  console.log(doubled);
  return (
    
    <div>
        {/*
        <Welcome />
        <Message name="KLU"/>
        <Login />
    */}
    <button onClick={() => greet("Student")}>
      Greet Student
    </button>
 <h2>Student Portal</h2>
      {isLoggedIn
        ? <p>Welcome to Student Dashboard</p>
        : <p>Please log in to continue</p>
      }
      <br/>
       <h2>Student Portal</h2>
      {isStudent && <p>Welcome, Student!</p>}
<br/>
<h2>Show / Hide Example</h2>
 
      {showMessage && <p>Hello Students!</p>}
 
      <button onClick={() => setShowMessage(!showMessage)}>
        Show / Hide
      </button>
      <br/>

     </div> );
     }

export default App;