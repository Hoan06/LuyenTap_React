import { useState, useEffect } from "react";
import LibraryHeader from "./LibraryHeader";
import BookTable from "./BookTable";

export interface BookType {
  id: number;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  quantity: number;
  available: number;
  isbn: string;
  status: "available" | "out_of_stock" | "discontinued";
}

export default function MainManager() {
  const [data, setData] = useState<BookType[]>(() => {
    const stored = localStorage.getItem("books");
    return stored ? JSON.parse(stored) : [];
  });

  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState<string | null>(null);

  // lưu vào localStorage
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(data));
  }, [data]);

  // lọc dữ liệu hiển thị
  const filteredData = data.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genreFilter ? book.genre === genreFilter : true;
    return matchesSearch && matchesGenre;
  });

  return (
    <div
      className="container"
      style={{ backgroundColor: "#6772d8", minHeight: "100vh" }}
    >
      <LibraryHeader
        data={data}
        setData={setData}
        search={search}
        setSearch={setSearch}
        genreFilter={genreFilter}
        setGenreFilter={setGenreFilter}
      />
      <BookTable data={filteredData} setData={setData} />
    </div>
  );
}
