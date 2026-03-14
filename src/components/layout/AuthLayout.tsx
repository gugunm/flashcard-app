import { Outlet, Link } from 'react-router'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex flex-col items-center justify-center p-4">
      <Link to="/" className="mb-8 text-3xl font-bold text-indigo-600">
        FlashCard English
      </Link>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <Outlet />
      </div>
    </div>
  )
}
