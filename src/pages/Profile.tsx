import { useAuthStore } from '@/store/auth.store';
import { Button } from '@/components/ui/button';

// Note: Backend doesn't have a user profile endpoint, so we'll show basic info from auth store
export function Profile() {
  const { user } = useAuthStore();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Thông tin cá nhân</h1>
      <div className="border rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
          <p className="text-lg">{user?.email || 'N/A'}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Họ tên</label>
          <p className="text-lg">{user?.fullName || 'N/A'}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Vai trò</label>
          <div className="flex gap-2 mt-2">
            {user?.roles?.map((role) => (
              <span
                key={role}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
        <div className="pt-4 border-t">
          <p className="text-sm text-gray-500 mb-4">
            TODO: Backend chưa có endpoint để cập nhật thông tin người dùng
          </p>
          <Button variant="outline" disabled>
            Cập nhật thông tin (Chưa có API)
          </Button>
        </div>
      </div>
    </div>
  );
}

