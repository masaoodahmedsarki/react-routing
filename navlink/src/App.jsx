
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './App.css'
import ProductList from './components/ProductList'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <h1>Our Products</h1>
      <ProductList />
    </QueryClientProvider>
  )
}

export default App
