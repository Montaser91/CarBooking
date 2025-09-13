import LogoLoading from '../assets/logoLoading.png'

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <img src={LogoLoading} alt="Logo" className="h-16 mb-4 animate-pulse" />
      <div className="w-48 h-1 bg-gray-200 rounded-full">
        <div className="h-full bg-blue-500 animate-pulse" style={{ width: '60%' }}></div>
      </div>
      <p className="mt-2 text-sm text-gray-500">Loading...</p>
    </div>
  );
}