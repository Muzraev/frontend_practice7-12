import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (err) {
      console.error('Ошибка загрузки товаров', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Удалить товар?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
    } catch {
      alert('Ошибка удаления');
    }
  };

  if (loading) return <div>Загрузка...</div>;

  const canCreate = user && (user.role === 'seller' || user.role === 'admin');
  const canEdit = user && (user.role === 'seller' || user.role === 'admin');
  const canDelete = user && user.role === 'admin';

  return (
    <div>
      <h2>Товары</h2>
      {canCreate && <Link to="/products/new">Создать товар</Link>}
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.title}</Link> - {product.price} руб.
            {canEdit && <Link to={`/products/${product.id}/edit`}> Редактировать</Link>}
            {canDelete && <button onClick={() => handleDelete(product.id)}> Удалить</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}