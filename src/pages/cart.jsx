


function Cart({ selectedMedicine, priceArray }) {

    return (
        <div>
            {selectedMedicine.map(medicine => (<div><img src={medicine.image} /></div>))}
            <div>Total: <p>{priceArray.reduce((a, b) => a + b, 0)}</p></div>
        </div>
    );
}