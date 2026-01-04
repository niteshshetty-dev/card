import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import CardComponent from "../src/components/card/CardComponent.js";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="App">
      <div className="container">
        {data.map((ele) => {
          return <CardComponent key={ele.id} data={ele} />;
        })}
      </div>
    </div>
  );
}

export default App;
