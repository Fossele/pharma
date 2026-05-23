import { BiCheckboxChecked } from "react-icons/bi";

function MedicineInfo({ medicine }) {
    return (
        <div>
            <img src={medicine.image} alt="Not available" />
            <div>
                <p>{location}</p>
                <p>{price}</p>
                <img src={BiCheckboxChecked} alt="Check Icon" />
            </div>
            <div>
                <p>{location}</p> *
                <p>{price}</p>
                <img src={BiCheckboxChecked} alt="Check Icon" />
            </div>
        </div>
    );
}