import React from 'react'

export default function Returns({ borrowings, returnsList, returnForm, setReturnForm, handleReturnSubmit }) {
  return (
    <section className="grid-layout">
      <div className="panel">
        <h2>Return Book</h2>
        <form onSubmit={handleReturnSubmit} className="form-grid">
          <label>
            Borrowing record
            <select value={returnForm.borrowingid} onChange={(e) => setReturnForm({ ...returnForm, borrowingid: e.target.value })} required>
              <option value="">Select borrowing</option>
              {borrowings.filter((record) => record.status === 'not returned').map((record) => (
                <option key={record.borrowingid} value={record.borrowingid}>
                  {record.borrowingid} - {record.bookTitle} by {record.firstname} {record.lastname}
                </option>
              ))}
            </select>
          </label>
          <label>
            Return date
            <input type="date" value={returnForm.returndate} onChange={(e) => setReturnForm({ ...returnForm, returndate: e.target.value })} required />
          </label>
          <label>
            Fine
            <input type="number" min="0" step="0.01" value={returnForm.fine} onChange={(e) => setReturnForm({ ...returnForm, fine: Number(e.target.value) })} />
          </label>
          <button type="submit" className="primary">Record Return</button>
        </form>
      </div>
      <div className="panel table-panel">
        <h2>Return Records</h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Borrowing ID</th><th>Return Date</th><th>Fine</th></tr>
          </thead>
          <tbody>
            {returnsList.map((returnRecord) => (
              <tr key={returnRecord.returningid}>
                <td>{returnRecord.returningid}</td>
                <td>{returnRecord.borrowingid}</td>
                <td>{returnRecord.returndate}</td>
                <td>{returnRecord.fine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
