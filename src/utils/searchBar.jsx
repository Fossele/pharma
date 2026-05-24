
import "./searchbar.css"
import { BsCameraVideo} from "react-icons/bs";
import { BiMicrophone } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";

function SearchBar() {

    return (
    <div className="search-bar">
        <img src={FaSearch} alt="search bar" />
        <input type="text" name="search-bar-input" id ="search-bar" />
        <img src={BsCameraVideo} alt="camera" />
        <img src={BiMicrophone} alt="microphone"/>
    </div>
    );

}

export default SearchBar;