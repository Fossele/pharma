


function Cart({ selectedMedicine, priceArray }) {

    return (<>{
        selectedMedicine ?
        <div>
            {selectedMedicine.map(medicine => (<div><img src={medicine.image} /></div>))}
            <div>Total: <p>{priceArray.reduce((a, b) => a + b, 0)}</p></div>
        </div> : <div>
            Your cart is empty.
        </div>
    }
    </>

    );
}

export default Cart;