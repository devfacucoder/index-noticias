import CardArticle from "../components/layout/CardArticle";
import Articles from "../components/layout/Articles";
import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="flex flex-col w-full  ">
      <Link to="/panel">
        Panel
      </Link>
      <Articles />
    </div>
  );
}

export default Home;
