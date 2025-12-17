export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">카메라샵</h3>
            <p className="text-gray-400">
              최고의 디지털 카메라와 액세서리를 제공합니다.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">고객센터</h4>
            <ul className="space-y-2 text-gray-400">
              <li>전화: 1588-0000</li>
              <li>이메일: support@camerashop.com</li>
              <li>운영시간: 평일 09:00 - 18:00</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">정보</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">회사소개</a></li>
              <li><a href="#" className="hover:text-white">이용약관</a></li>
              <li><a href="#" className="hover:text-white">개인정보처리방침</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">소셜 미디어</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">페이스북</a></li>
              <li><a href="#" className="hover:text-white">인스타그램</a></li>
              <li><a href="#" className="hover:text-white">유튜브</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 카메라샵. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}


