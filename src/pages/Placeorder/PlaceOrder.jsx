import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import './PlaceOrder.css';
import { StoreContext } from '../../context/Storecontext';

const PlaceOrder = () => {
  const navigate = useNavigate();
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className='place-order-container'>
      <form className='place-order'>
        <div className="place-order-left">
          <p className="title">Delivery Information</p>
          <div className="multi-fields">
            <input type="text" placeholder='First Name' />
            <input type="text" placeholder='Last Name' />
          </div>
          <input type="email" placeholder='Email address' />
          <input type="text" placeholder='Street' />

          <div className="multi-fields">
            <input type="text" placeholder='City' />
            <input type="text" placeholder='State' />
          </div>
          <div className="multi-fields">
            <input type="text" placeholder='Zip Code' />
            <input type="text" placeholder='Country' />
          </div>
          <input type="text" placeholder='Phone' />
        </div>

        <div className="place-order-right">
          <div className="cart-bottom">
            <div className="cart-total">
              <h2>Cart Totals</h2>
              <div>
                <div className="cart-total-details">
                  <p>Subtotal</p>
                  <p>${getTotalCartAmount ? getTotalCartAmount() : 0}</p>
                </div>
                <div className="cart-total-details">
                  <p>Delivery Fee</p>
                  <p>$2</p>
                </div>
                <div className="cart-total-details">
                  <p>Total</p>
                  <p>${getTotalCartAmount ? getTotalCartAmount() + 2 : 2}</p>
                </div>
              </div>
              <button >
                PROCEED TO PAYMENT
              </button>
            </div>

            <div className="cart-promocode">
              <p>If you have a promo code, enter it here</p>
              <div className='cart-promocode-input'>
                <input type="text" placeholder='Promo code' />
                <button type='button'>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PlaceOrder;