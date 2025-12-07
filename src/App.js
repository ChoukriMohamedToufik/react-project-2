import Name from "./Components/Name";
import Price from "./Components/Price";
import Description from "./Components/Description";
import Image from "./Components/Image";

import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
   
  var firstName="headset"

  return (
    <div className="App">
      {firstName?<p>Hello</p>:<p>Hello there</p>}
      {firstName? <img src='https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SL1500_.jpg' alt='photo'/>:null}
      <Card style={{ width: '18rem' }}>  
      <Image/>
      <Card.Body>
        <Card.Title><Name/></Card.Title>
        <Card.Text>
        <Description/>
        </Card.Text>
        <Price/>
      </Card.Body>
    </Card>
    </div>
  );
}

export default App;