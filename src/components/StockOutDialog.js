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

export const StockOutDialog = ({ open, onOpenChange, onSuccess, inventory }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    product_name: '',
    quantity: '',
    date_out: new Date().toISOString().split('T')[0],
    note: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/inventory/stock-out`, formData, getAxiosConfig());
      toast.success(t('stockOutSuccess'));
      setFormData({
        product_name: '',
        quantity: '',
        date_out: new Date().toISOString().split('T')[0],
        note: '',
      });
      onOpenChange(false);
      onSuccess();
    } catch (error) {
      if (error.response?.status === 400) {
        toast.error(t('insufficientStock'));
      } else {
        toast.error(t('error'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" data-testid="stock-out-dialog">
        <DialogHeader>
          <DialogTitle>{t('addStockOut')}</DialogTitle>
          <DialogDescription>
            {t('selectProduct')}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="product_name">{t('productName')}</Label>
              <Select
                value={formData.product_name}
                onValueChange={(value) => setFormData({ ...formData, product_name: value })}
                required
              >
                <SelectTrigger data-testid="stock-out-product-name">
                  <SelectValue placeholder={t('selectProduct')} />
                </SelectTrigger>
                <SelectContent>
                  {inventory.map((item) => (
                    <SelectItem key={item.id} value={item.product_name}>
                      {item.product_name} ({t('currentStock')}: {item.current_stock})
                    </SelectItem>
                  ))}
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
                data-testid="stock-out-quantity"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date_out">{t('dateOut')}</Label>
              <Input
                id="date_out"
                type="date"
                value={formData.date_out}
                onChange={(e) => setFormData({ ...formData, date_out: e.target.value })}
                required
                data-testid="stock-out-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">{t('note')}</Label>
              <Textarea
                id="note"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                placeholder={t('enterNote')}
                data-testid="stock-out-note"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t('cancel')}
            </Button>
            <Button type="submit" disabled={loading} data-testid="stock-out-submit">
              {loading ? t('loading') : t('save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};