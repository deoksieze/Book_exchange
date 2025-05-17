import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="bg-teal-50 min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-orange-600 mb-4">Добро пожаловать в BookSwap</h1>
      <p className="text-lg text-gray-700 max-w-xl text-center mb-6">
        Платформа для обмена книгами между людьми, которые ценят чтение. Делитесь, находите и получайте новые книги!
      </p>
      <div className="space-x-4">
        <Link to="/register" className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
          Зарегистрироваться
        </Link>
        <Link to="/login" className="border border-orange-500 text-orange-600 px-4 py-2 rounded hover:bg-orange-100">
          Войти
        </Link>
      </div>
    </div>
  );
}
