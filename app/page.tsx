export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Logo/Brand */}
        <div className="mb-12">
          <h1 className="text-6xl md:text-8xl font-bold text-black mb-4">
            Schema Mind
          </h1>
          <div className="w-24 h-1 bg-black mx-auto"></div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <h2 className="text-3xl md:text-5xl font-semibold text-gray-800 mb-6 animate-pulse">
            Coming Soon
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The ultimate tool for backend developers to create, manage, and visualize database schemas with ease.
          </p>

          <div className="bg-gray-50 rounded-lg p-8 border border-gray-200 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-black mb-4">
              Something Amazing is Coming
            </h3>
            <p className="text-gray-700 text-lg">
              We're building the future of schema management for developers who want to work fast and efficiently.
            </p>
          </div>

          {/* Features Preview */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="w-12 h-12 mb-3 mx-auto">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full text-black">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-black mb-2">Lightning Fast</h4>
              <p className="text-gray-600">Create schemas in seconds, not hours</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="w-12 h-12 mb-3 mx-auto">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full text-black">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="6"/>
                  <circle cx="12" cy="12" r="2"/>
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-black mb-2">Developer Focused</h4>
              <p className="text-gray-600">Built by developers, for developers</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="w-12 h-12 mb-3 mx-auto">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full text-black">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-black mb-2">Powerful Tools</h4>
              <p className="text-gray-600">Everything you need in one place</p>
            </div>
          </div>

          {/* Announcement Badge */}
          <div className="mt-12">
            <div className="inline-flex items-center px-6 py-3 bg-black text-white font-semibold text-lg rounded">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 mr-2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              Stay tuned for the announcement
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
