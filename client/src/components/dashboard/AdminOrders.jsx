import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { MdViewList } from 'react-icons/md';

import api from '../../utils/api';
import { formatPrice } from '../../utils/helpers';
import TheSpinner from '../../layout/TheSpinner';

const STATUS_OPTIONS = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
    const token = useSelector((state) => state.auth.token);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            await api.get('/sanctum/csrf-cookie');
            const response = await api.get('/api/orders', {
                headers: { Authorization: 'Bearer ' + token },
            });
            setOrders(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [token]);

    const updateStatus = async (orderId, status) => {
        try {
            await api.patch(
                `/api/orders/${orderId}/status`,
                { status },
                { headers: { Authorization: 'Bearer ' + token } }
            );
            setOrders((prev) =>
                prev.map((order) => (order.id === orderId ? { ...order, status } : order))
            );
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <div className="flex items-center mx-4 my-8 p-8 bg-white shadow-2xl drop-shadow-md">
                <span className="text-4xl text-primary mr-6">
                    <MdViewList />
                </span>
                <h2 className="uppercase text-4xl tracking-widest font-semibold">Orders</h2>
            </div>
            <div className="bg-white mx-4 p-8 shadow-lg">
                {loading && <TheSpinner />}
                {!loading && orders.length === 0 && (
                    <p className="text-gray-600">No orders yet.</p>
                )}
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                        <thead className="border-b font-semibold text-gray-700">
                            <tr>
                                <th className="py-3 pr-4">ID</th>
                                <th className="py-3 pr-4">Customer</th>
                                <th className="py-3 pr-4">Total</th>
                                <th className="py-3 pr-4">Status</th>
                                <th className="py-3 pr-4">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id} className="border-b border-gray-100">
                                    <td className="py-4 pr-4">#{order.id}</td>
                                    <td className="py-4 pr-4">
                                        {order.user?.name}
                                        <br />
                                        <span className="text-gray-500 text-xs">{order.user?.email}</span>
                                    </td>
                                    <td className="py-4 pr-4">{formatPrice(order.total)}</td>
                                    <td className="py-4 pr-4">
                                        <select
                                            className="form-select rounded border-gray-300 capitalize"
                                            value={order.status}
                                            onChange={(e) => updateStatus(order.id, e.target.value)}
                                        >
                                            {STATUS_OPTIONS.map((s) => (
                                                <option key={s} value={s}>
                                                    {s}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="py-4 pr-4 text-gray-500">
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;