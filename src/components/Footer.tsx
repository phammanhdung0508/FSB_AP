export function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-auto">
      <div className="px-6 py-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-blue-900 mb-3">Về Academic Portal</h3>
            <p className="text-sm text-gray-600">
              Cổng thông tin sinh viên giúp quản lý học tập, tra cứu thông tin và kết nối với trường học.
            </p>
          </div>
          
          <div>
            <h3 className="text-blue-900 mb-3">Liên kết</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Hướng dẫn sử dụng</a></li>
              <li><a href="#" className="hover:text-blue-600">Quy chế đào tạo</a></li>
              <li><a href="#" className="hover:text-blue-600">Lịch học kỳ</a></li>
              <li><a href="#" className="hover:text-blue-600">Hỗ trợ kỹ thuật</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-blue-900 mb-3">Liên hệ</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Email: support@academicportal.edu.vn</li>
              <li>Hotline: 1900 xxxx</li>
              <li>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-6 text-center text-sm text-gray-500">
          <p>&copy; 2025 Academic Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
