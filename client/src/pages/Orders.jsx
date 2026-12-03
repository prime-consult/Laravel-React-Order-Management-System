import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import PageHero from '../layout/PageHero';
import api from '../utils/api';
import { formatPrice } from '../utils/helpers';
import TheSpinner from '../layout/TheSpinner';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { x: '-100vw', transition: { ease: 'easeInOut' } },
};

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-indigo-100 text-indigo-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

const Orders = () => {
    const { isAuthenticated, token } = useSelector((state) => state.auth);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isAuthenticated || !token) {
            return;
        }

        const loadOrders = async () => {
            try {
                await api.get('/sanctum/csrf-cookie');
                const response = await api.get('/api/orders', {
                    headers: { Authorization: 'Bearer ' + token },
                });
                setOrders(response.data);
            } catch (err) {
                setError('Unable to load your orders.');
            } finally {
                setLoading(false);
            }
        };

        loadOrders();
    }, [isAuthenticated, token]);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" exit="exit">
            <PageHero title="my orders" />
            <div className="w-[90%] max-w-4xl mx-auto mb-40 mt-24">
                {loading && <TheSpinner />}
                {error && <p className="text-red-600 text-center">{error}</p>}
                {!loading && !error && orders.length === 0 && (
                    <p className="text-center text-gray-600 text-lg">You have not placed any orders yet.</p>
                )}
                <ul className="space-y-6">
                    {orders.map((order) => (
                        <li key={order.id} className="bg-white shadow-lg rounded-lg p-6">
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                                <div>
                                    <h3 className="font-bold text-xl text-gray-800">Order #{order.id}</h3>
                                    <p className="text-sm text-gray-500">
                                        {new Date(order.created_at).toLocaleString()}
                                    </p>
                                </div>
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${
                                        statusColors[order.status] || 'bg-gray-100 text-gray-800'
                                    }`}
                                >
                                    {order.status}
                                </span>
                            </div>
                            <p className="font-semibold text-secondary-100 mb-4">{formatPrice(order.total)}</p>
                            <ul className="border-t pt-4 space-y-2 text-sm text-gray-600">
                                {order.items?.map((item) => (
                                    <li key={item.id} className="flex justify-between">
                                        <span>
                                            {item.product_name} × {item.quantity}
                                        </span>
                                        <span>{formatPrice(item.unit_price * item.quantity)}</span>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};

export default Orders;