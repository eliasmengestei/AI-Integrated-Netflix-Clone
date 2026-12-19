import "./App.css";
import Banner from "./Compontes/Banner/Banner";
import DisplayRow from "./Compontes/Displayrow/Displayrow";
import Footer from "./Compontes/Footer/Footer";
import Header from "./Compontes/Header/Header";
import { Route, Routes } from "react-router-dom";
import CatalogPage from "./Pages/CatalogPage/CatalogPage";
import MyListPage from "./Pages/MyListPage/MyListPage";
import SearchPage from "./Pages/SearchPage/SearchPage";

function HomePage() {
  return (
    <>
      <Banner />
      <DisplayRow />
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tv-shows" element={<CatalogPage page="tvShows" />} />
        <Route path="/movies" element={<CatalogPage page="movies" />} />
        <Route
          path="/new-and-popular"
          element={<CatalogPage page="newAndPopular" />}
        />
        <Route
          path="/browse-by-language"
          element={<CatalogPage page="languages" />}
        />
        <Route path="/my-list" element={<MyListPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
