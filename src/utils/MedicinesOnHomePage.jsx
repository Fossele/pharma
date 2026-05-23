import MedicineCard from "./medicineCard.jsx"

function MedicinesOnHomePage({ data }) {



    return (
        <div className="medicines">
            {
                data.map(item => (<MedicineCard key={item.id} image={item.image} name={item.name} />))
            }
        </div>
    )
}

export default MedicinesOnHomePage;
