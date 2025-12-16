import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { addressApi } from '@/api/address.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Trash2, Edit, Star } from 'lucide-react';
import type { AddressRequest, AddressResponse } from '@/types';

const addressSchema = z.object({
  fullName: z.string().min(1, 'Họ tên không được để trống'),
  phone: z.string().regex(/^[0-9+]{9,15}$/, 'Số điện thoại không hợp lệ'),
  province: z.string().min(1, 'Tỉnh/Thành phố không được để trống'),
  district: z.string().min(1, 'Quận/Huyện không được để trống'),
  ward: z.string().min(1, 'Phường/Xã không được để trống'),
  street: z.string().min(1, 'Đường/Số nhà không được để trống'),
  defaultAddress: z.boolean().optional(),
});

type AddressForm = z.infer<typeof addressSchema>;

export function Addresses() {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => addressApi.getMyAddresses(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
  });

  const createMutation = useMutation({
    mutationFn: (data: AddressRequest) => addressApi.create(data),
    onSuccess: () => {
      toast.success('Đã thêm địa chỉ');
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
      reset();
    },
    onError: () => {
      toast.error('Không thể thêm địa chỉ');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: AddressRequest }) =>
      addressApi.update(id, data),
    onSuccess: () => {
      toast.success('Đã cập nhật địa chỉ');
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
      reset();
      setEditingId(null);
    },
    onError: () => {
      toast.error('Không thể cập nhật địa chỉ');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => addressApi.delete(id),
    onSuccess: () => {
      toast.success('Đã xóa địa chỉ');
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
    },
    onError: () => {
      toast.error('Không thể xóa địa chỉ');
    },
  });

  const setDefaultMutation = useMutation({
    mutationFn: (id: number) => addressApi.setDefault(id),
    onSuccess: () => {
      toast.success('Đã đặt làm địa chỉ mặc định');
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
      queryClient.invalidateQueries({ queryKey: ['address', 'default'] });
    },
    onError: () => {
      toast.error('Không thể đặt địa chỉ mặc định');
    },
  });

  const onSubmit = (data: AddressForm) => {
    const addressData: AddressRequest = {
      fullName: data.fullName,
      phone: data.phone,
      province: data.province,
      district: data.district,
      ward: data.ward,
      street: data.street,
      defaultAddress: data.defaultAddress,
    };

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: addressData });
    } else {
      createMutation.mutate(addressData);
    }
  };

  const handleEdit = (address: AddressResponse) => {
    setEditingId(address.id);
    setValue('fullName', address.fullName);
    setValue('phone', address.phone);
    setValue('province', address.province);
    setValue('district', address.district);
    setValue('ward', address.ward);
    setValue('street', address.street);
    setValue('defaultAddress', address.defaultAddress);
  };

  const handleCancel = () => {
    setEditingId(null);
    reset();
  };

  if (isLoading) return <Loading />;
  if (error) return <ErrorState message="Không thể tải danh sách địa chỉ" />;

  const addresses = data?.data || [];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Địa chỉ của tôi</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? 'Chỉnh sửa địa chỉ' : 'Thêm địa chỉ mới'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 border rounded-lg p-6">
            <div>
              <label className="block text-sm font-medium mb-1">Họ tên</label>
              <Input
                {...register('fullName')}
                placeholder="Nguyễn Văn A"
                className={errors.fullName ? 'border-red-500' : ''}
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Số điện thoại</label>
              <Input
                {...register('phone')}
                placeholder="0912345678"
                className={errors.phone ? 'border-red-500' : ''}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tỉnh/Thành phố</label>
              <Input
                {...register('province')}
                placeholder="Hà Nội"
                className={errors.province ? 'border-red-500' : ''}
              />
              {errors.province && (
                <p className="mt-1 text-sm text-red-500">{errors.province.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Quận/Huyện</label>
              <Input
                {...register('district')}
                placeholder="Quận 1"
                className={errors.district ? 'border-red-500' : ''}
              />
              {errors.district && (
                <p className="mt-1 text-sm text-red-500">{errors.district.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phường/Xã</label>
              <Input
                {...register('ward')}
                placeholder="Phường 1"
                className={errors.ward ? 'border-red-500' : ''}
              />
              {errors.ward && (
                <p className="mt-1 text-sm text-red-500">{errors.ward.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Đường/Số nhà</label>
              <Input
                {...register('street')}
                placeholder="123 Đường ABC"
                className={errors.street ? 'border-red-500' : ''}
              />
              {errors.street && (
                <p className="mt-1 text-sm text-red-500">{errors.street.message}</p>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="defaultAddress"
                {...register('defaultAddress')}
                className="h-4 w-4"
              />
              <label htmlFor="defaultAddress" className="text-sm">
                Đặt làm địa chỉ mặc định
              </label>
            </div>
            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="flex-1"
              >
                {editingId ? 'Cập nhật' : 'Thêm địa chỉ'}
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Hủy
                </Button>
              )}
            </div>
          </form>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Danh sách địa chỉ</h2>
          {addresses.length === 0 ? (
            <EmptyState message="Chưa có địa chỉ nào" />
          ) : (
            <div className="space-y-4">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className="border rounded-lg p-4 relative"
                >
                  {address.defaultAddress && (
                    <div className="absolute top-2 right-2">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    </div>
                  )}
                  <div className="pr-8">
                    <p className="font-semibold text-lg">{address.fullName}</p>
                    <p className="text-sm text-gray-600">{address.phone}</p>
                    <p className="text-sm text-gray-600 mt-2">
                      {address.street}, {address.ward}, {address.district}, {address.province}
                    </p>
                    {address.defaultAddress && (
                      <span className="inline-block mt-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">
                        Mặc định
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(address)}
                      disabled={editingId === address.id}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Sửa
                    </Button>
                    {!address.defaultAddress && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDefaultMutation.mutate(address.id)}
                        disabled={setDefaultMutation.isPending}
                      >
                        Đặt mặc định
                      </Button>
                    )}
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteMutation.mutate(address.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

