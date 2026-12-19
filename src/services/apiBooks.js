import supabase from "./supabase";

export async function getBooks() {
  let { data: books, error } = await supabase.from("books").select("*");

  if (error) {
    throw new Error(error.message);
  }

  return books;
}

export async function deleteBook(bookId) {
  const { data: book, error } = await supabase
    .from("books")
    .delete()
    .eq("id", bookId);
  if (error) {
    throw new Error(error.message);
  }

  return book;
}
