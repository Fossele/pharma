import SearchBar from "../utils/searchBar.jsx";
import MedicinesOnHomePage from "../utils/MedicinesOnHomePage.jsx";

const data = [{
        id: 1, image: "#", name: "hello"
    }, {
        id: 2, image: "#", name: "Joko"
    }, {
        id: 3, image: "#", name: "Mollo"
    }]

const Home = () => {
    return (
        <div>
            hello
            <SearchBar />
            <MedicinesOnHomePage data={data}/>
        </div>
    );
}

export default Home;