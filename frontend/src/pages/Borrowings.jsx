import React from 'react'

export default function Borrowings({ books, members, borrowings, borrowingForm, setBorrowingForm, handleBorrowingSubmit, editBorrowingId, setEditBorrowingId, handleEditBorrowing, handleDelete }) {
  return (
    <section className="grid-layout">
      <div className="panel">
        <h2>Borrow Books</h2>
        <form onSubmit={handleBorrowingSubmit} className="form-grid">
          <label>
            Member
            <select value={borrowingForm.memberid} onChange={(e) => setBorrowingForm({ ...borrowingForm, memberid: e.target.value })} required>
              <option value="">Select member</option>
              {members.map((member) => (
                <option key={member.memberid} value={member.memberid}>{member.firstname} {member.lastname}</option>
              ))}
            </select>
          </label>
          <label>
            Book
            <select value={borrowingForm.bookid} onChange={(e) => setBorrowingForm({ ...borrowingForm, bookid: e.target.value })} required>
              <option value="">Select book</option>
              {books.map((book) => (
                <option key={book.bookid} value={book.bookid}>{book.title}</option>
              ))}
            </select>
          </label>
          <label>
            Borrow date
            <input type="date" value={borrowingForm.borrowdate} onChange={(e) => setBorrowingForm({ ...borrowingForm, borrowdate: e.target.value })} required />
          </label>
          <label>
            Due date
            <input type="date" value={borrowingForm.duedate} onChange={(e) => setBorrowingForm({ ...borrowingForm, duedate: e.target.value })} required />
          </label>
          <div className="button-row">
            <button type="submit" className="primary">{editBorrowingId ? 'Update Borrowing' : 'Save Borrowing'}</button>
            {editBorrowingId && <button type="button" className="secondary" onClick={() => { setEditBorrowingId(null); setBorrowingForm({ memberid: '', bookid: '', borrowdate: new Date().toISOString().slice(0, 10), duedate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10) }) }}>Cancel</button>}
          </div>
        </form>
      </div>
      <div className="panel table-panel">
        <h2>Borrowing Records</h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Member</th><th>Book</th><th>Borrowed</th><th>Due</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {borrowings.map((record) => (
              <tr key={record.borrowingid}>
                <td>{record.borrowingid}</td>
                <td>{record.firstname} {record.lastname}</td>
                <td>{record.bookTitle}</td>
                <td>{record.borrowdate}</td>
                <td>{record.duedate}</td>
                <td>{record.status}</td>
                <td className="actions">
                  <button onClick={() => handleEditBorrowing(record)}>Edit</button>
                  <button onClick={() => handleDelete(`/borrowings/${record.borrowingid}`)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
