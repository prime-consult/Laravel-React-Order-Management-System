import React, { useState } from 'react';

import swal from 'sweetalert';

import { FaCcVisa } from 'react-icons/fa';
import { formatPrice } from '../../utils/helpers';
import { useDispatch, useSelector } from 'react-redux';
import { cartActions } from '../../store/cart-slice';
import api from '../../utils/api';


const CheckoutContent = ({ totalPrice, name }) => {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart.items);
    const token = useSelector((state) => state.auth.token);
    const [shippingAddress, setShippingAddress] = useState('');
    const [notes, setNotes] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const placeOrder = async () => {
        if (!token) {
            swal({ title: 'Login required', text: 'Please log in to place an order.', icon: 'warning' });
            return;
        }

        const items = cart.map((item) => ({
            product_id: item.id,
            quantity: item.quantity,
        }));

        setSubmitting(true);
        try {
            await api.get('/sanctum/csrf-cookie');
            const response = await api.post(
                '/api/orders',
                {
                    items,
                    shipping_address: shippingAddress || null,
                    notes: notes || null,
                },
                {
                    headers: { Authorization: 'Bearer ' + token },
                }
            );

            const orderId = response.data.order?.id;
            dispatch(cartActions.clearCart());
            swal({
                title: 'Order placed!',
                text: orderId
                    ? `Your order #${orderId} was created successfully. Total: ${formatPrice(totalPrice)}`
                    : `Order created. Total: ${formatPrice(totalPrice)}`,
                icon: 'success',
                button: 'OK!',
            });
        } catch (error) {
            let message = 'Could not place order. Please try again.';
            if (error.response?.data?.errors) {
                message = Object.values(error.response.data.errors).flat().join(' ');
            } else if (error.response?.data?.message) {
                message = error.response.data.message;
            }
            swal({ title: 'Checkout failed', text: message, icon: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <div className="w-[95%] sm:w-[80%] lg:w-[50%] mx-auto px-8 py-12 shadow-lg rounded-xl">
                <h2 className="capitalize text-3xl font-bold tracking-wider mb-10 leading-relaxed">Hello, {name}</h2>
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Shipping address (optional)</label>
                    <textarea
                        className="form-textarea w-full rounded border-gray-300"
                        rows={3}
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="Street, city, postal code"
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Order notes (optional)</label>
                    <textarea
                        className="form-textarea w-full rounded border-gray-300"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                    />
                </div>
                <div className='flex justify-between items-center'>
                    <p className="text-lg capitalize mb-4">Subtotal : </p>
                    <span className="italic font-semibold">{formatPrice(totalPrice)}</span>
                </div>
                <div className='flex justify-between items-center'>
                    <p className="text-lg capitalize mb-4">estimated shipping : </p>
                    <span className="italic font-semibold">{formatPrice(5.99)}</span>
                </div>
                <div className='flex justify-between items-center'>
                    <p className="text-lg capitalize mb-4">shipping discount : </p>
                    <span className="italic font-semibold">{formatPrice(-5.99)}</span>
                </div>
                <hr className='my-6' />
                <div className='flex justify-between items-center'>
                    <p className="text-xl capitalize mb-4 font-bold">Total : </p>
                    <span className="italic font-bold">{formatPrice(totalPrice)}</span>
                </div>
            </div>
            <div className="w-[95%] sm:w-[80%] lg:w-[50%] mx-auto mt-12 px-8 py-12 shadow-lg rounded-xl">
                <div className="w-[80%] m-auto border rounded">
                    <div className='flex'>
                        <span className="text-3xl flex items-center justify-center rounded-l border border-gray-100 border-r-0 py-1 px-2 bg-gray-300  text-black">
                            <FaCcVisa />
                        </span>
                        <input type="text" placeholder="4532 5480 0703 8026" className="form-input w-full rounded-r" disabled />
                    </div>
                    <button
                        type="button"
                        className="capitalize py-3 text-xl font-bold tracking-widest text-primary bg-secondary-100 w-full drop-shadow-2xl disabled:opacity-60"
                        onClick={placeOrder}
                        disabled={submitting}
                    >
                        {submitting ? 'Placing order…' : 'Place order'}
                    </button>
                </div>
            </div>
        </div>
    );
};


export default CheckoutContent;