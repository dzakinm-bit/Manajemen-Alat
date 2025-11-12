import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { StockInDialog } from './StockInDialog';
import { StockOutDialog } from './StockOutDialog';
import { EditDialog } from './EditDialog';
import {
  Package,
  TrendingUp,
  LogOut,
  Moon,
  Sun,
  Search,
  Download,
  Plus,
  Minus,
  Edit2,
  Trash2,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const getAxiosConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const Dashboard = ({ onLogout }) => {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [stockInOpen, setStockInOpen] = useState(false);
  const [stockOutOpen, setStockOutOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => {
    fetchInventory();
  }, []);

  useEffect(() => {
    filterInventory();
  }, [inventory, searchTerm, categoryFilter]);

  const fetchInventory = async () => {
    try {
      const response = await axios.get(`${API}/inventory`, getAxiosConfig());
      setInventory(response.data);
    } catch (error) {
      toast.error(t('error'));
    } finally {
      setLoading(false);
    }
  };

  const filterInventory = () => {
    let filtered = [...inventory];

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((item) => item.category === categoryFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.product_code.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredInventory(filtered);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;

    try {
      await axios.delete(`${API}/inventory/${itemToDelete.id}`, getAxiosConfig());
      toast.success(t('deleteSuccess'));
      fetchInventory();
    } catch (error) {
      toast.error(t('error'));
    } finally {
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    }
  };

  const handleExport = async (type) => {
    try {
      const endpoint = type === 'inventory' ? '/export/inventory' : '/export/transactions';
      const response = await axios.get(`${API}${endpoint}`, {
        ...getAxiosConfig(),
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${type}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success(t('success'));
    } catch (error) {
      toast.error(t('error'));
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Baru':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Second':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Baru Pulang':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getCategoryLabel = (category) => {
    if (category === 'Baru') return t('baru');
    if (category === 'Second') return t('second');
    if (category === 'Baru Pulang') return t('baruPulang');
    return category;
  };

  const totalItems = inventory.length;
  const totalStock = inventory.reduce((sum, item) => sum + item.current_stock, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('inventoryManagement')}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleLanguage}
                className="text-xl"
                data-testid="language-toggle-button"
              >
                {language === 'id' ? '🇮🇩' : '🇬🇧'}
              </Button>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                data-testid="theme-toggle-button"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              {/* Logout */}
              <Button
                variant="ghost"
                size="icon"
                onClick={onLogout}
                data-testid="logout-button"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg" data-testid="total-items-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">{t('totalItems')}</CardTitle>
              <Package className="h-8 w-8 opacity-80" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold" data-testid="total-items-count">{totalItems}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg" data-testid="total-stock-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">{t('totalStock')}</CardTitle>
              <TrendingUp className="h-8 w-8 opacity-80" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold" data-testid="total-stock-count">{totalStock}</div>
            </CardContent>
          </Card>
        </div>

        {/* Action Bar */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder={t('searchPlaceholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="search-input"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full lg:w-[200px]" data-testid="category-filter">
                  <SelectValue placeholder={t('filter')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('all')}</SelectItem>
                  <SelectItem value="Baru">{t('baru')}</SelectItem>
                  <SelectItem value="Second">{t('second')}</SelectItem>
                  <SelectItem value="Baru Pulang">{t('baruPulang')}</SelectItem>
                </SelectContent>
              </Select>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  onClick={() => setStockInOpen(true)}
                  className="bg-green-600 hover:bg-green-700"
                  data-testid="add-stock-in-button"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {t('addStockIn')}
                </Button>

                <Button
                  onClick={() => setStockOutOpen(true)}
                  variant="destructive"
                  data-testid="add-stock-out-button"
                >
                  <Minus className="h-4 w-4 mr-2" />
                  {t('addStockOut')}
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" data-testid="export-button">
                      <Download className="h-4 w-4 mr-2" />
                      {t('export')}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => handleExport('inventory')}>
                      {t('exportInventory')}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExport('transactions')}>
                      {t('exportTransactions')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="inventory-table">
                <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">{t('productName')}</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">{t('productCode')}</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">{t('category')}</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">{t('stockIn')}</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">{t('stockOut')}</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">{t('currentStock')}</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">{t('dateIn')}</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">{t('dateOut')}</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">{t('actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {loading ? (
                    <tr>
                      <td colSpan="9" className="px-4 py-8 text-center text-gray-500">
                        {t('loading')}
                      </td>
                    </tr>
                  ) : filteredInventory.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="px-4 py-8 text-center text-gray-500">
                        {t('noData')}
                      </td>
                    </tr>
                  ) : (
                    filteredInventory.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800" data-testid={`inventory-row-${item.id}`}>
                        <td className="px-4 py-3 text-sm">{item.product_name}</td>
                        <td className="px-4 py-3 text-sm">{item.product_code}</td>
                        <td className="px-4 py-3">
                          <Badge className={getCategoryColor(item.category)}>
                            {getCategoryLabel(item.category)}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-center text-sm">{item.stock_in}</td>
                        <td className="px-4 py-3 text-center text-sm">{item.stock_out}</td>
                        <td className="px-4 py-3 text-center text-sm font-semibold">
                          {item.current_stock}
                        </td>
                        <td className="px-4 py-3 text-sm">{item.date_in || '-'}</td>
                        <td className="px-4 py-3 text-sm">{item.date_out || '-'}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setEditItem(item);
                                setEditOpen(true);
                              }}
                              data-testid={`edit-button-${item.id}`}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setItemToDelete(item);
                                setDeleteDialogOpen(true);
                              }}
                              data-testid={`delete-button-${item.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Dialogs */}
      <StockInDialog
        open={stockInOpen}
        onOpenChange={setStockInOpen}
        onSuccess={fetchInventory}
      />

      <StockOutDialog
        open={stockOutOpen}
        onOpenChange={setStockOutOpen}
        onSuccess={fetchInventory}
        inventory={inventory}
      />

      {editItem && (
        <EditDialog
          open={editOpen}
          onOpenChange={setEditOpen}
          item={editItem}
          onSuccess={fetchInventory}
        />
      )}

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('delete')}</AlertDialogTitle>
            <AlertDialogDescription>{t('deleteConfirm')}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              {t('delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};