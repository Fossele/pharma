function MedicineCard({image, name}){
    return(
        <div>
            <img src={image} alt="medicine image"/>
            <p>{name}</p>
            <button>Get more info <img src = "#" alt="Direction icon"/> </button>
        </div>
    )
}

export default MedicineCard;