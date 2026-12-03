import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import {FaWallet} from 'react-icons/fa'
import BarChart from '../../charts/BarChart';
import LineChart from '../../charts/LineChart';
import DoughnutChart from '../../charts/DoughnutChart';
import RadarChart from '../../charts/RadarChart';
import api from '../../utils/api';
import { formatPrice } from '../../utils/helpers';


const DashboardContent = () => {
    const token = useSelector((state) => state.auth.token);
    const products = useSelector((state) => state.products.products);
    const [requestStats, setRequestStats] = useState(null);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const load = async () => {
            try {
                await api.get('/sanctum/csrf-cookie');
                const headers = { Authorization: 'Bearer ' + token };
                const [countsRes, ordersRes] = await Promise.all([
                    api.get('/api/request-counts', { headers }),
                    api.get('/api/orders', { headers }),
                ]);
                setRequestStats(countsRes.data);
                setOrders(ordersRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        if (token) {
            load();
        }
    }, [token]);

    const totalProducts = products.length;
    const totalOrders = orders.length;
    const pendingOrders = orders.filter((o) => o.status === 'pending').length;
    const revenue = orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + Number(o.total), 0);

  const statCards = [
        {
            label: 'Products',
            value: totalProducts,
            sub: 'catalog items',
        },
        {
            label: 'Orders',
            value: totalOrders,
            sub: 'all time',
        },
        {
            label: 'Pending',
            value: pendingOrders,
            sub: 'awaiting fulfillment',
        },
        {
            label: 'Revenue',
            value: formatPrice(revenue),
            sub: 'excl. cancelled',
        },
    ];

    return (
        <div className=''>
            <div className='bg-indigo-200 m-7 p-6'>
                <div className='text-4xl text-gray-800 font-medium'>Good morning, Administrator.</div>
                <div className='mt-4'>
                    OrderHub live stats
                    {requestStats && (
                        <span className="text-gray-600 text-sm ml-2">
                            · API calls (24h): {requestStats.request_count_last_day}
                        </span>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 m-7">
                {statCards.map((card) => (
                    <div key={card.label} className="bg-white p-6 shadow-md rounded-lg">
                        <span className='text-amber-400 text-2xl'><FaWallet /></span>
                        <h2 className="font-bold text-xl text-gray-700">OrderHub</h2>
                        <h3 className="uppercase my-2 font-bold text-sm text-gray-400">{card.label}</h3>
                        <p className="font-bold text-3xl">{card.value}</p>
                        <p className="text-gray-500 text-sm mt-1">{card.sub}</p>
                    </div>
                ))}
            </div>

            <div className='flex m-7 space-x-6'>
                <div className='w-1/2 bg-white p-4'>
                    <span className='text-amber-400 text-2xl'><FaWallet /></span>
                    <h2 className="font-bold text-xl text-gray-700">OrderHub</h2>
                    <h3 className="uppercase my-3 font-bold text-sm text-gray-400">order volume</h3>
                    <BarChart />
                </div>
                <div className='w-1/2 bg-white p-4'>
                    <span className='text-amber-400 text-2xl'><FaWallet /></span>
                    <h2 className="font-bold text-xl text-gray-700">OrderHub</h2>
                    <h3 className="uppercase my-3 font-bold text-sm text-gray-400">revenue trend</h3>
                    <LineChart />
                </div>
            </div>

            <div className='flex m-7 space-x-6'>
                <div className='w-1/2 bg-white p-4'>
                    <span className='text-amber-400 text-2xl'><FaWallet /></span>
                    <h2 className="font-bold text-xl text-gray-700">OrderHub</h2>
                    <h3 className="uppercase my-3 font-bold text-sm text-gray-400">categories</h3>
                    <DoughnutChart />
                </div>
                <div className='w-1/2 bg-white p-4'>
                    <span className='text-amber-400 text-2xl'><FaWallet /></span>
                    <h2 className="font-bold text-xl text-gray-700">OrderHub</h2>
                    <h3 className="uppercase my-3 font-bold text-sm text-gray-400">performance</h3>
                    <RadarChart />
                </div>
            </div>
        </div>
    );
};


export default DashboardContent;