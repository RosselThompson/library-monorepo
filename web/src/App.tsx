import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import BooksPage from "./pages/BooksPage";
import BookDetailPage from "./pages/BookDetailPage";
import BookReaderPage from "./pages/BookReaderPage";
import NotFound from "./pages/NotFound";
import Layout from "./components/layout/Layout";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<Layout />}>
					<Route index element={<Navigate to="/books" replace />} />
					<Route path='/books' element={<BooksPage />} />
					<Route path='/book/:id' element={<BookDetailPage />} />
					<Route
						path='/book/:id/page/:pageNumber'
						element={<BookReaderPage />}
					/>
					<Route path='*' element={<NotFound />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
