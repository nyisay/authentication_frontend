import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  const handleLogout = () => {
    document.cookie = "auth_token=; Max-Age=0; path=/;";
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Authentication System Dashboard
          </h1>
          <p className="text-gray-600">
            Welcome! You’re successfully logged in using secure token-based authentication.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 - Authentication Dashboard */}
          <div className="group block rounded-xl bg-white shadow hover:shadow-md transition p-5">
            <div className="relative rounded-lg overflow-hidden h-60 mb-4">
              <img
                src="https://images.unsplash.com/photo-1556155092-8707de31f9c4?auto=format&fit=crop&w=800&q=80"
                alt="Authentication Dashboard"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Authentication Dashboard
            </h3>
            <p className="text-sm text-gray-600">
              Manage user registration, token generation, and authentication validation securely.
            </p>
          </div>

          {/* Card 2 - Security Insights */}
          <div className="group block rounded-xl bg-white shadow hover:shadow-md transition p-5">
            <div className="relative rounded-lg overflow-hidden h-60 mb-4">
              <img
                src="Cybersecurity2019.png"
                alt="Security Insights"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Security Insights
            </h3>
            <p className="text-sm text-gray-600">
              Analyze login attempts, token expiration, and encryption performance metrics.
            </p>
          </div>

          {/* Card 3 - System Support */}
          <div className="group block rounded-xl bg-white shadow hover:shadow-md transition p-5">
            <div className="relative rounded-lg overflow-hidden h-60 mb-4">
              <img
                src="systemsupport.png"
                alt="System Support"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              System Support
            </h3>
            <p className="text-sm text-gray-600">
              Access documentation, FAQs, and your system’s demonstration video here.
            </p>
          </div>
        </div>

        {/* Logout Button */}
        <div className="mt-20 flex justify-center">
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      </div>
    </div>
  );
}
