import Header from './components/Header'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome to React Quiz Arena!
          </h2>

          <p className="text-gray-600 mt-3">
            Get ready to test your knowledge.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App