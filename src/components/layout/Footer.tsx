export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Về chúng tôi</h3>
            <p className="text-sm text-gray-600">
              Hệ thống thương mại điện tử hiện đại với đầy đủ tính năng.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Liên hệ</h3>
            <p className="text-sm text-gray-600">Email: support@ecommerce.com</p>
            <p className="text-sm text-gray-600">Hotline: 1900-xxxx</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Theo dõi</h3>
            <p className="text-sm text-gray-600">© 2024 E-Commerce. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

