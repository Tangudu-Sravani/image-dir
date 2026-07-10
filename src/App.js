import japan from "./japan.jpg";
import twitter from "../twitter.png";
export default function App() {
  return (
    <div>
      <h1>Image Test</h1>
      <img src={japan} alt="Japan" width={300} />
      <img src={twitter} alt="twitter :_ " />
    </div>
  );
}
