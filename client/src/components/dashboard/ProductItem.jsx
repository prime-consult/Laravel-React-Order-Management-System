import React from "react";
import { Link } from "react-router-dom";
import { HiChevronDoubleRight } from 'react-icons/hi';
import { FiTrash2 } from 'react-icons/fi';
import swal from 'sweetalert';
import { useDispatch, useSelector } from 'react-redux';

import { formatPrice } from "../../utils/helpers";
import { PLACEHOLDER_IMAGE } from "../../utils/constants";
import { deleteProduct } from "../../store/actions/products-actions";

const ProductItem = ({ product, update }) => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  const handleDelete = () => {
    swal({
      title: 'Delete product?',
      text: `Remove "${product.name}" from the catalog?`,
      icon: 'warning',
      buttons: true,
      dangerMode: true,
    }).then(async (willDelete) => {
      if (willDelete) {
        await dispatch(deleteProduct({ id: product.id, token }));
        swal('Deleted', 'Product removed.', 'success');
      }
    });
  };

  return (
    <div className="flex space-x-6 border border-white rounded-lg shadow-lg p-4">
      <div>
        <img
          className="w-[300px] h-[200px] object-contain rounded"
          src={product.thumbnail || PLACEHOLDER_IMAGE}
          alt={product.name}
        />
      </div>
      <div className="flex flex-col flex-1">
        <h2 className="font-semibold text-lg tracking-widest my-4">
          {product.name}
        </h2>
        <span className="block text-secondary-100 font-bold text-sm">
          {formatPrice(product.price)}
        </span>
        <p className="text-gray-500 mt-6">
          {product.description.substring(0, 150)}...
        </p>
        {update && (
          <div className="ml-auto mt-auto flex gap-2">
            <button
              type="button"
              className="bg-red-500 text-white px-4 py-1 rounded-md shadow-md flex items-center"
              onClick={handleDelete}
            >
              Delete
              <span className="inline-block ml-2"><FiTrash2 /></span>
            </button>
            <Link
              className="bg-secondary-100 text-white px-4 py-1 rounded-md shadow-md flex items-center"
              to={`/admin/dashboard/updateproducts/${product.id}`}
              state={{ product }}
            >
              Update
              <span className="inline-block ml-2">{<HiChevronDoubleRight />}</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductItem;