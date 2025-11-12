import React, { useState } from 'react';
import axios from 'axios';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const getAxiosConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const StockInDialog = ({ open, onOpenChange, onSuccess }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    product_name: '',
    product_code: '',
    category: '',
    quantity: '',
    date_in: new Date().toISOString().split('T')[0],
    note: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/inventory/stock-in`, formData, getAxiosConfig());
      toast.success(t('stockInSuccess'));
      setFormData({
        product_name: '',
        product_code: '',
        category: '',
        quantity: '',
        date_in: new Date().toISOString().split('T')[0],
        note: '',
      });
      onOpenChange(false);
      onSuccess();
    } catch (error) {
      toast.error(t('error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" data-testid="stock-in-dialog">
        <DialogHeader>
          <DialogTitle>{t('addStockIn')}</DialogTitle>
          <DialogDescription>
            {t('enterProductName')}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="product_name">{t('productName')}</Label>
              <Input
                id="product_name"
                value={formData.product_name}
                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                placeholder={t('enterProductName')}
                required
                data-testid="stock-in-product-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product_code">{t('productCode')}</Label>
              <Input
                id="product_code"
                value={formData.product_code}
                onChange={(e) => setFormData({ ...formData, product_code: e.target.value })}
                placeholder={t('enterProductCode')}
                required
                data-testid="stock-in-product-code"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">{t('category')}</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
                required
              >
                <SelectTrigger data-testid="stock-in-category">
                  <SelectValue placeholder={t('selectCategory')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Baru">{t('baru')}</SelectItem>
                  <SelectItem value="Second">{t('second')}</SelectItem>
                  <SelectItem value="Baru Pulang">{t('baruPulang')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">{t('quantity')}</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                placeholder={t('enterQuantity')}
                required
                data-testid="stock-in-quantity"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date_in">{t('dateIn')}</Label>
              <Input
                id="date_in"
                type="date"
                value={formData.date_in}
                onChange={(e) => setFormData({ ...formData, date_in: e.target.value })}
                required
                data-testid="stock-in-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">{t('note')}</Label>
              <Textarea
                id="note"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                placeholder={t('enterNote')}
                data-testid="stock-in-note"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t('cancel')}
            </Button>
            <Button type="submit" disabled={loading} data-testid="stock-in-submit">
              {loading ? t('loading') : t('save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};