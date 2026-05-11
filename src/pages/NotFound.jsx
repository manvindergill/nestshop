export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black text-white">
      
      <h1 className="text-7xl font-bold">
        404
      </h1>

      <p className="text-2xl mt-4">
        Page Not Found
      </p>

      <p className="text-gray-400 mt-2">
        The page you are looking for does not exist.
      </p>

    </div>
  );
}