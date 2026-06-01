import React from 'react'

export default function Books({ books, bookForm, setBookForm, handleBookSubmit, editBookId, setEditBookId, handleEditBook, handleDelete }) {
  return (
    <section className="grid-layout">
      <div className="panel">
        <h2>Books</h2>
        <form onSubmit={handleBookSubmit} className="form-grid">
          <label>
            Title
            <input value={bookForm.title} onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })} required />
          </label>
          <label>
            Author
            <input value={bookForm.author} onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })} required />
          </label>
          <label>
            Publisher
            <input value={bookForm.publisher} onChange={(e) => setBookForm({ ...bookForm, publisher: e.target.value })} required />
          </label>
          <label>
            Category
            <input value={bookForm.category} onChange={(e) => setBookForm({ ...bookForm, category: e.target.value })} required />
          </label>
          <label>
            Quantity
            <input type="number" min="0" value={bookForm.quantity} onChange={(e) => setBookForm({ ...bookForm, quantity: Number(e.target.value) })} required />
          </label>
          <div className="button-row">
            <button type="submit" className="primary">{editBookId ? 'Update Book' : 'Add Book'}</button>
            {editBookId && <button type="button" className="secondary" onClick={() => { setEditBookId(null); setBookForm({ title: '', author: '', publisher: '', category: '', quantity: 1 }) }}>Cancel</button>}
          </div>
        </form>
      </div>
      <div className="panel table-panel">
        <h2>Active Books</h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Title</th><th>Author</th><th>Category</th><th>Qty</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.bookid}>
                <td>{book.bookid}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>{book.quantity}</td>
                <td className="actions">
                  <button onClick={() => handleEditBook(book)}>Edit</button>
                  <button onClick={() => handleDelete(`/books/${book.bookid}`)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
