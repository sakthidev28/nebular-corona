import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Upload } from 'lucide-react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import Pagination from '../../components/Pagination';

const CATEGORIES = ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Sports', 'Beauty', 'Toys', 'Other'];

const emptyForm = { name: '', description: '', price: '', category: 'Electronics', stock: '' };

const AdminProducts = () => {
    const { showToast } = useToast();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [files, setFiles] = useState([]);
    const [existingImages, setExistingImages] = useState([]);
    const [submitting, setSubmitting] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const { data } = await api.get(`/products?page=${page}&limit=10`);
            setProducts(data.products);
            setPages(data.pages);
        } catch { /* empty */ }
        setLoading(false);
    };

    useEffect(() => { fetchProducts(); }, [page]);

    const openAdd = () => {
        setEditingId(null);
        setForm(emptyForm);
        setFiles([]);
        setExistingImages([]);
        setShowModal(true);
    };

    const openEdit = (product) => {
        setEditingId(product._id);
        setForm({ name: product.name, description: product.description, price: product.price, category: product.category, stock: product.stock });
        setFiles([]);
        setExistingImages(product.images || []);
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('name', form.name);
            formData.append('description', form.description);
            formData.append('price', form.price);
            formData.append('category', form.category);
            formData.append('stock', form.stock);
            if (editingId) {
                formData.append('existingImages', JSON.stringify(existingImages));
            }
            for (const file of files) {
                formData.append('images', file);
            }

            if (editingId) {
                await api.put(`/products/${editingId}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
                showToast('Product updated', 'success');
            } else {
                await api.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
                showToast('Product created', 'success');
            }
            setShowModal(false);
            fetchProducts();
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to save product', 'error');
        }
        setSubmitting(false);
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            showToast('Product deleted', 'info');
            fetchProducts();
        } catch {
            showToast('Failed to delete', 'error');
        }
    };

    const removeExistingImage = (publicId) => {
        setExistingImages((prev) => prev.filter((img) => img.publicId !== publicId));
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Products</h1>
                <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm">
                    <Plus className="w-4 h-4" /> Add Product
                </button>
            </div>

            {/* Table */}
            <div className="card overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-dark-600">
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Product</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Category</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Price</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Stock</th>
                            <th className="text-right text-dark-300 font-medium py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p._id} className="border-b border-dark-700/50 hover:bg-dark-700/30">
                                <td className="py-3 px-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded bg-dark-800 overflow-hidden flex-shrink-0">
                                            <img src={p.images?.[0]?.url || 'https://via.placeholder.com/40'} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <span className="text-white font-medium truncate max-w-[200px]">{p.name}</span>
                                    </div>
                                </td>
                                <td className="py-3 px-4 text-dark-200">{p.category}</td>
                                <td className="py-3 px-4 text-white font-medium">₹{p.price?.toFixed(2)}</td>
                                <td className="py-3 px-4">
                                    <span className={p.stock > 0 ? 'text-green-400' : 'text-red-400'}>{p.stock}</span>
                                </td>
                                <td className="py-3 px-4 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(p)} className="p-2 rounded hover:bg-dark-600 text-dark-200 hover:text-primary-400 transition-colors">
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDelete(p._id)} className="p-2 rounded hover:bg-dark-600 text-dark-200 hover:text-red-400 transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Pagination page={page} pages={pages} onPageChange={setPage} />

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="card w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 animate-scale-in">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-white">{editingId ? 'Edit Product' : 'Add Product'}</h2>
                            <button onClick={() => setShowModal(false)} className="text-dark-300 hover:text-white"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-sm text-dark-200 mb-1.5 block">Name</label>
                                <input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" required />
                            </div>
                            <div>
                                <label className="text-sm text-dark-200 mb-1.5 block">Description</label>
                                <textarea value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} className="input-field" rows={3} required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-dark-200 mb-1.5 block">Price (₹)</label>
                                    <input type="number" step="0.01" value={form.price} onChange={(e) => setForm(f => ({ ...f, price: e.target.value }))} className="input-field" required />
                                </div>
                                <div>
                                    <label className="text-sm text-dark-200 mb-1.5 block">Stock</label>
                                    <input type="number" value={form.stock} onChange={(e) => setForm(f => ({ ...f, stock: e.target.value }))} className="input-field" required />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm text-dark-200 mb-1.5 block">Category</label>
                                <select value={form.category} onChange={(e) => setForm(f => ({ ...f, category: e.target.value }))} className="input-field">
                                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            {/* Existing images */}
                            {existingImages.length > 0 && (
                                <div>
                                    <label className="text-sm text-dark-200 mb-1.5 block">Current Images</label>
                                    <div className="flex flex-wrap gap-2">
                                        {existingImages.map((img) => (
                                            <div key={img.publicId} className="relative w-16 h-16 rounded overflow-hidden group">
                                                <img src={img.url} alt="" className="w-full h-full object-cover" />
                                                <button type="button" onClick={() => removeExistingImage(img.publicId)} className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <X className="w-4 h-4 text-white" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div>
                                <label className="text-sm text-dark-200 mb-1.5 block">Upload Images</label>
                                <label className="flex items-center gap-2 input-field cursor-pointer hover:border-primary-500">
                                    <Upload className="w-4 h-4 text-dark-300" />
                                    <span className="text-dark-300 text-sm">{files.length ? `${files.length} file(s) selected` : 'Choose files...'}</span>
                                    <input type="file" multiple accept="image/*" onChange={(e) => setFiles([...e.target.files])} className="hidden" />
                                </label>
                            </div>
                            <button type="submit" disabled={submitting} className="btn-primary w-full">
                                {submitting ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;

