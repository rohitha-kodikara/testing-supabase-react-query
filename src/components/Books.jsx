import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getBooks } from "../services/apiBooks";
import { deleteBook } from "../services/apiBooks";
import { useState } from "react";
import DeleteDialobBox from "./DeleteDialobBox";

const Books = () => {
  const [bookToDelete, setBookToDelete] = useState(null);

  const queryClient = useQueryClient();

  const {
    data: books,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["books"],
    queryFn: getBooks,
  });

  const {
    mutate,
    isLoading: isDeleting,
    isError: isDeleteError,
  } = useMutation({
    mutationFn: (bookId) => deleteBook(bookId),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
    onError: (error) => console.error(error.message),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Error fetching books.</div>;
  }
  if (isDeleteError) {
    return <div>Error deleting book.</div>;
  }
  if (isDeleting) {
    return <div>Deleting book...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-bold tracking-tight">Books</h1>
        <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-slate-100 text-sm uppercase tracking-wide text-slate-600">
              <tr>
                <th scope="col" className="border-b border-slate-300 px-5 py-4">
                  ID
                </th>
                <th scope="col" className="border-b border-slate-300 px-5 py-4">
                  Book title
                </th>
                <th scope="col" className="border-b border-slate-300 px-5 py-4">
                  Published year
                </th>
                <th scope="col" className="border-b border-slate-300 px-5 py-4">
                  Price
                </th>
                <th scope="col" className="border-b border-slate-300 px-5 py-4">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {books.map((book) => (
                <tr
                  key={book.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-5 py-4 text-slate-600">{book.id}</td>
                  <td className="px-5 py-4 font-medium">{book.title}</td>
                  <td className="px-5 py-4 text-slate-600">
                    {book.published_year}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    LKR.{book.price.toFixed(2)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Edit ${book.title}`}
                        className="rounded-md border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setBookToDelete(book.id);
                        }}
                        type="button"
                        aria-label={`Delete ${book.title}`}
                        className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {bookToDelete && (
        <DeleteDialobBox
          onCancel={() => setBookToDelete(null)}
          onConfirm={() => {
            mutate(bookToDelete);
            setBookToDelete(null);
          }}
        />
      )}
    </main>
  );
};

export default Books;
