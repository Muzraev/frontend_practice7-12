import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch {
        alert('Товар не найден');
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <div>Загрузка...</div>;

  const canEdit = user && (user.role === 'seller' || user.role === 'admin');

  return (
    <div>
      <h2>{product.title}</h2>
      <p>Категория: {product.category}</p>
      <p>Описание: {product.description}</p>
      <p>Цена: {product.price} руб.</p>
      {canEdit && <Link to={`/products/${id}/edit`}>Редактировать</Link>}
      <br />
      <Link to="/products">Назад к списку</Link>
    </div>
  );
}