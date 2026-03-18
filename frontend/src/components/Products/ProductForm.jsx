import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    price: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || (user.role !== 'seller' && user.role !== 'admin')) {
      navigate('/products');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        try {
          const response = await api.get(`/products/${id}`);
          setForm(response.data);
        } catch {
          alert('Ошибка загрузки товара');
          navigate('/products');
        }
      };
      fetchProduct();
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const productData = {
        ...form,
        price: parseFloat(form.price)
      };
      if (id) {
        await api.put(`/products/${id}`, productData);
      } else {
        await api.post('/products', productData);
      }
      navigate('/products');
    } catch {
      alert('Ошибка сохранения');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>{id ? 'Редактировать товар' : 'Создать товар'}</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Название" value={form.title} onChange={handleChange} required />
        <input name="category" placeholder="Категория" value={form.category} onChange={handleChange} required />
        <textarea name="description" placeholder="Описание" value={form.description} onChange={handleChange} required />
        <input name="price" type="number" step="0.01" placeholder="Цена" value={form.price} onChange={handleChange} required />
        <button type="submit" disabled={loading}>
          {loading ? 'Сохранение...' : (id ? 'Обновить' : 'Создать')}
        </button>
      </form>
    </div>
  );
}